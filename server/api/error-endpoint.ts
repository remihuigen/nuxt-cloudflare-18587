import * as Sentry from "@sentry/nuxt";

const aFunctionThatFails = () => {
    throw new Error("This is a test error");
}

export default defineEventHandler((event) => {
    try {
        aFunctionThatFails();
    } catch (err) {
        Sentry.captureException(err);
    }

    return {
        caught: 'an-error',
    }
})