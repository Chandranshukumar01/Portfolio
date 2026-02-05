/**
 * Centralized configuration for environment variables.
 * Provides type-safe access and defaults where appropriate.
 */

const getEnv = (key, required = false) => {
    const value = process.env[key];
    if (required && !value) {
        console.warn(`[Config] Missing required environment variable: ${key}`);
    }
    return value || '';
};

export const env = {
    // EmailJS Configuration
    emailJs: {
        serviceId: getEnv('REACT_APP_EMAILJS_SERVICE_ID', true),
        templateId: getEnv('REACT_APP_EMAILJS_TEMPLATE_ID', true),
        publicKey: getEnv('REACT_APP_EMAILJS_PUBLIC_KEY', true),
    },

    // App Configuration
    nodeEnv: getEnv('NODE_ENV'),
    isDev: getEnv('NODE_ENV') === 'development',
    isProd: getEnv('NODE_ENV') === 'production',
};

export default env;
