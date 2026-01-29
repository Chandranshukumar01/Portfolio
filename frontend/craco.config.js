// craco.config.js
const path = require("path");
// TerserPlugin is included with webpack in Create React App
// If you encounter issues, install: npm install --save-dev terser-webpack-plugin
const TerserPlugin = require("terser-webpack-plugin");
const CompressionPlugin = require("compression-webpack-plugin");
const BundleAnalyzerPlugin = require("webpack-bundle-analyzer").BundleAnalyzerPlugin;
const { HtmlWebpackPlugin } = require('html-webpack-plugin');
require("dotenv").config();

// Check if we're in development/preview mode (not production build)
// Craco sets NODE_ENV=development for start, NODE_ENV=production for build
const isDevServer = process.env.NODE_ENV !== "production";

// Environment variable overrides
const config = {
  enableHealthCheck: process.env.ENABLE_HEALTH_CHECK === "true",
  enableVisualEdits: isDevServer, // Only enable during dev server
  enableBundleAnalyzer: process.env.BUNDLE_ANALYZER === "true",
};

// Conditionally load visual edits modules only in dev mode
let setupDevServer;
let babelMetadataPlugin;

if (config.enableVisualEdits) {
  setupDevServer = require("./plugins/visual-edits/dev-server-setup");
  babelMetadataPlugin = require("./plugins/visual-edits/babel-metadata-plugin");
}

// Conditionally load health check modules only if enabled
let WebpackHealthPlugin;
let setupHealthEndpoints;
let healthPluginInstance;

if (config.enableHealthCheck) {
  WebpackHealthPlugin = require("./plugins/health-check/webpack-health-plugin");
  setupHealthEndpoints = require("./plugins/health-check/health-endpoints");
  healthPluginInstance = new WebpackHealthPlugin();
}

const webpackConfig = {
  eslint: {
    configure: {
      extends: ["plugin:react-hooks/recommended"],
      rules: {
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "warn",
      },
    },
  },
  webpack: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
    configure: (webpackConfig, { env }) => {
      // Production-only optimizations
      if (env === 'production') {
        // Code splitting for heavy dependencies
        webpackConfig.optimization = {
          ...webpackConfig.optimization,
          splitChunks: {
            ...(webpackConfig.optimization && webpackConfig.optimization.splitChunks
              ? webpackConfig.optimization.splitChunks
              : {}),
            cacheGroups: {
              ...(webpackConfig.optimization && webpackConfig.optimization.splitChunks && webpackConfig.optimization.splitChunks.cacheGroups
                ? webpackConfig.optimization.splitChunks.cacheGroups
                : {}),
              // Three.js and React Three - very large, load only when needed
              three: {
                test: /[\\/]node_modules[\\/](three|@react-three)[\\/]/,
                name: 'vendor-three',
                chunks: 'async', // Only load when imported dynamically
                priority: 40,
                enforce: true,
              },
            },
          },
          // Ensure runtime chunk is separate and async-loaded for better caching
          runtimeChunk: {
            name: 'runtime',
          },
        };

        // Disable source maps in production to reduce bundle size
        webpackConfig.devtool = false;
        // Enable source maps for bundle analysis (temporary)
        if (process.env.GENERATE_SOURCEMAP === 'true') {
          webpackConfig.devtool = 'source-map';
        }

        // Minification with TerserPlugin
        // Configure TerserPlugin to remove console logs and optimize code
        const existingMinimizer = webpackConfig.optimization.minimizer || [];
        const terserIndex = existingMinimizer.findIndex(
          plugin => plugin.constructor.name === 'TerserPlugin'
        );
        
        const terserConfig = {
          terserOptions: {
            compress: {
              drop_console: true, // Remove console.log in production
              drop_debugger: true,
              pure_funcs: ['console.log', 'console.info', 'console.debug'], // Remove specific console methods
            },
            format: {
              comments: false, // Remove comments
            },
          },
          extractComments: false, // Don't extract comments to separate file
        };

        if (terserIndex >= 0) {
          // Replace existing TerserPlugin config
          existingMinimizer[terserIndex] = new TerserPlugin(terserConfig);
        } else {
          // Add new TerserPlugin
          existingMinimizer.push(new TerserPlugin(terserConfig));
        }
        
        webpackConfig.optimization.minimizer = existingMinimizer;

        // Make main CSS non-render-blocking to eliminate LCP render delay
        webpackConfig.plugins = webpackConfig.plugins.map(plugin => {
          if (plugin.constructor && plugin.constructor.name === 'HtmlWebpackPlugin') {
            // Override CSS injection to be non-render-blocking
            plugin.options.cssLoader = 'style-loader';
            // Post-process HTML to make CSS non-render-blocking
            const originalPostProcess = plugin.options.postProcess;
            plugin.options.postProcess = (html) => {
              let processed = html;
              if (originalPostProcess) {
                processed = originalPostProcess(html);
              }
              // Make main CSS non-render-blocking
              processed = processed.replace(
                /<link href="[^"]*\/static\/css\/main[^"]*\.css"[^>]*>/,
                '<link href="/static/css/main.css" rel="stylesheet" media="print" onload="this.media=\'all\'"><noscript><link href="/static/css/main.css" rel="stylesheet"></noscript>'
              );
              return processed;
            };
          }
          return plugin;
        });

        // Gzip compression for production
        webpackConfig.plugins.push(
          new CompressionPlugin({
            algorithm: 'gzip',
            test: /\.(js|css|html|svg|json)$/,
            threshold: 8192, // Only compress files larger than 8KB
            minRatio: 0.8, // Only compress if compression ratio is better than 80%
            deleteOriginalAssets: false, // Keep original files
          })
        );

        // Add Bundle Analyzer if enabled
        if (config.enableBundleAnalyzer) {
          webpackConfig.plugins.push(
            new BundleAnalyzerPlugin({
              analyzerMode: 'static',
              openAnalyzer: false,
              reportFilename: 'bundle-report.html',
              defaultSizes: 'gzip',
              generateStatsFile: true,
              statsFilename: 'bundle-stats.json',
              statsOptions: { source: false }
            })
          );
        }
      }

      // Add ignored patterns to reduce watched directories
      webpackConfig.watchOptions = {
        ...webpackConfig.watchOptions,
        ignored: [
          '**/node_modules/**',
          '**/.git/**',
          '**/build/**',
          '**/dist/**',
          '**/coverage/**',
          '**/public/**',
        ],
      };

      // Add health check plugin to webpack if enabled
      if (config.enableHealthCheck && healthPluginInstance) {
        webpackConfig.plugins.push(healthPluginInstance);
      }
      return webpackConfig;
    },
  },
};

// Babel configuration
const babelPlugins = [];

// Add visual edits metadata plugin during dev server
if (config.enableVisualEdits && babelMetadataPlugin) {
  babelPlugins.push(babelMetadataPlugin);
}

// React 19 Compiler - Start in development mode (safer)
// After testing, can be enabled in production
const isDev = process.env.NODE_ENV === 'development';
const enableReactCompiler = process.env.REACT_COMPILER === '1';
try {
  // Check if plugin is available
  require.resolve('babel-plugin-react-compiler');
  
  if (isDev && enableReactCompiler) {
    babelPlugins.push([
      'babel-plugin-react-compiler',
      {
        // No runtimeModule needed for React 19 - compiler is built-in
        compilationMode: 'infer', // Automatically compiles all components
        panicThreshold: 'critical_errors', // Only panic on critical errors
      }
    ]);
    console.log('[CRACO] ✅ React 19 Compiler enabled in development mode');
  }
} catch (error) {
  // Plugin not installed or not available
  if (isDev) {
    console.warn('[CRACO] ⚠️ React Compiler plugin not found. Install with: npm install --save-dev babel-plugin-react-compiler');
  }
}

if (babelPlugins.length > 0) {
  webpackConfig.babel = {
    ...webpackConfig.babel,
    plugins: babelPlugins,
  };
}

webpackConfig.devServer = (devServerConfig) => {
  // Apply visual edits dev server setup only if enabled
  if (config.enableVisualEdits && setupDevServer) {
    devServerConfig = setupDevServer(devServerConfig);
  }

  // Add health check endpoints if enabled
  if (config.enableHealthCheck && setupHealthEndpoints && healthPluginInstance) {
    const originalSetupMiddlewares = devServerConfig.setupMiddlewares;

    devServerConfig.setupMiddlewares = (middlewares, devServer) => {
      // Call original setup if exists
      if (originalSetupMiddlewares) {
        middlewares = originalSetupMiddlewares(middlewares, devServer);
      }

      // Setup health endpoints
      setupHealthEndpoints(devServer, healthPluginInstance);

      return middlewares;
    };
  }

  return devServerConfig;
};

// Jest configuration for path aliases and module resolution
webpackConfig.jest = {
  configure: (jestConfig) => {
    jestConfig.moduleNameMapper = {
      ...jestConfig.moduleNameMapper,
      '^@/(.*)$': '<rootDir>/src/$1',
      '^react-router-dom$': '<rootDir>/src/__mocks__/react-router-dom.js',
    };
    return jestConfig;
  },
};

module.exports = webpackConfig;
