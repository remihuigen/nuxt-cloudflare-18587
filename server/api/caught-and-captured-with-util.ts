const aFunctionThatFails = () => {
    throw new Error("This is a test error");
}

export default defineEventHandler((event) => {
    const { captureException } = useSentry()
    try {
        aFunctionThatFails();
    } catch (err) {
        captureException(err);
    }

    return {
        caught: 'an-error',
    }
})