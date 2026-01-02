// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},
    modules: ['@sentry/nuxt/module'],

    // Set org and project if source maps are wanted
    sentry: {
        org: 'onderwijsin',
        project: 'nuxt-cloudflare-18587',
        sourcemaps: {
            // Delete this if source map uploading is desired
            disable: true
        }
    },

    nitro: {
        preset: 'cloudflare_module',
        cloudflare: {
            deployConfig: true,
            nodeCompat: true
        }
    },

    sourcemap: {
        client: 'hidden'
    },

    runtimeConfig: {
        sentry: {
            environment: process.env.NODE_ENV || 'development',
            dsn: process.env.SENTRY_DSN!
        }
    }
})