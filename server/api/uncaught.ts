import * as Sentry from "@sentry/nuxt";

const aFunctionThatFails = () => {
    throw new Error("This is a test error");
}

export default defineEventHandler((event) => {
    aFunctionThatFails();

    return {
        caught: 'nothing',
    }
})