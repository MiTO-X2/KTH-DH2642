export function SuspenseView(props) {
    const { promise, error } = props;

    // Case 1: No promise
    if (!promise) {
        return <span>no data</span>;
    }

    // Case 2: Promise exists but has an error
    if (error) {
        return <span>{error.toString()}</span>;
    }

    // Case 3: Promise exists and is pending (no error yet)
    return <img src="https://brfenergi.se/iprog/loading.gif" alt="Loading..." />;
}
