const aFunctionThatFails = () => {
    throw new Error("This is an uncaught error for testing Sentry!");
}

export default defineEventHandler(() => {
    aFunctionThatFails();

    return {
        caught: 'nothing',
    }
})