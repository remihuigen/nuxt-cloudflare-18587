import * as Sentry from '@sentry/nuxt'

export const useSentry = () => {
	const sentry = Sentry

	return { sentry, captureException: sentry.captureException.bind(sentry) }
}
