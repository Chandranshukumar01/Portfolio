const getEnv = (key, required = false) => {
    // Astro uses import.meta.env for environment variables
    const value = import.meta.env[key];
    if (required && !value) {
        console.warn(`[Config] Missing required environment variable: ${key}`);
    }
    return value || '';
};

export const env = {
    // EmailJS Configuration
    // Note: Variables must start with PUBLIC_ to be available on the client
    emailJs: {
        serviceId: getEnv('PUBLIC_EMAILJS_SERVICE_ID', true),
        templateId: getEnv('PUBLIC_EMAILJS_TEMPLATE_ID', true),
        publicKey: getEnv('PUBLIC_EMAILJS_PUBLIC_KEY', true),
    },

    // App Configuration
    nodeEnv: import.meta.env.MODE,
    isDev: import.meta.env.DEV,
    isProd: import.meta.env.PROD,
};

export default env;
