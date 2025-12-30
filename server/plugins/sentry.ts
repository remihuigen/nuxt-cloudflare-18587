import { sentryCloudflareNitroPlugin } from '@sentry/nuxt/module/plugins'

export default defineNitroPlugin(sentryCloudflareNitroPlugin({
    dsn: "add-your-dsn-here",
    tracesSampleRate: 1.0,
    sendDefaultPii: true,
    debug: false,
}))