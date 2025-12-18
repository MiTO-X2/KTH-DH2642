export function AuthenticationView(props) {
    function handleLoginACB() {
        props.onLogin();
    }

    return (
        <div>
            <button onClick={handleLoginACB}>Login with Google</button>
        </div>
    );
}

