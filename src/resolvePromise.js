export function resolvePromise(prms, promiseState) {
    // Reset the promise state
    promiseState.promise = prms;
    promiseState.data = null;
    promiseState.error = null;

    // Only run if promise is not null
    if (!prms) return;

    // Define callbacks with access to promiseState
    function dataACB(result) {
        // Check for race condition
        if (promiseState.promise === prms) {
            promiseState.data = result;
        }
    }

    function errorACB(err) {
        // Check for race condition
        if (promiseState.promise === prms) {
            promiseState.error = err;
        }
    }

    // Attach callbacks to the promise
    prms.then(dataACB).catch(errorACB);
}
