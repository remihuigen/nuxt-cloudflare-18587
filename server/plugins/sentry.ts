import { sentryCloudflareNitroPlugin } from '@sentry/nuxt/module/plugins'

export default defineNitroPlugin(sentryCloudflareNitroPlugin(() => {
    const { sentry: { dsn, environment } } = useRuntimeConfig()
    return {
        dsn,
        environment,
        tracesSampleRate: 1.0,
        sendDefaultPii: true,
        debug: false,
    }
}))