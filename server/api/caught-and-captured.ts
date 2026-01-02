import * as Sentry from "@sentry/nuxt";

const aFunctionThatFails = () => {
    throw new Error("This is a captured error");
}

export default defineEventHandler(() => {
    try {
        aFunctionThatFails();
    } catch (err) {
        Sentry.captureException(err);
    }

    return {
        caught: 'an-error',
    }
})