import js from "@eslint/js";
import reactPlugin from "eslint-plugin-react";
import astroPlugin from "eslint-plugin-astro";
// import jsxA11yPlugin from "eslint-plugin-jsx-a11y";
import astroParser from "astro-eslint-parser";
import globals from "globals";

export default [
    {
        ignores: ["dist/**", ".astro/**", "node_modules/**", ".lighthouseci/**", "playwright-report/**", "test-results/**"],
    },
    js.configs.recommended,
    ...astroPlugin.configs.recommended,
    ...astroPlugin.configs["jsx-a11y-recommended"],
    {
        files: ["**/*.{js,mjs,cjs,jsx}"],
        plugins: {
            react: reactPlugin,
        },
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.es2021,
            },
        },
        settings: {
            react: {
                version: "detect",
            },
        },
        rules: {
            ...reactPlugin.configs.recommended.rules,
            "react/react-in-jsx-scope": "off",
            "react/prop-types": "off",
            "no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
        },
    },
    {
        files: ["**/*.{ts,tsx}"],
        plugins: {
            react: reactPlugin,
        },
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            parser: await import("@typescript-eslint/parser").then(m => m.default),
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.es2021,
            },
        },
        settings: {
            react: {
                version: "detect",
            },
        },
        rules: {
            ...reactPlugin.configs.recommended.rules,
            "react/react-in-jsx-scope": "off",
            "react/prop-types": "off",
            "no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
        },
    },
    {
        files: ["**/*.astro"],
        languageOptions: {
            parser: astroParser,
            parserOptions: {
                sourceType: "module",
                ecmaVersion: "latest",
            },
        },
        rules: {
            // Astro specific rules
        },
    },
    {
        files: ["**/*.test.{js,jsx,ts,tsx}"],
        languageOptions: {
            globals: {
                ...globals.jest,
                ...globals.browser,
            },
        },
        rules: {
            "no-undef": "off",
        },
    },
];
