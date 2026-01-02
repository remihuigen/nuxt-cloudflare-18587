const aFunctionThatFails = () => {
    throw new Error("This is a captured error sent via util");
}

export default defineEventHandler(() => {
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