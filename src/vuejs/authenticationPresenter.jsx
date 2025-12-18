import { auth } from "/src/firestoreModel.js";
import { AuthenticationView } from "../views/authenticationView.jsx";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

export function AuthenticationPresenter(props) {
    const provider = new GoogleAuthProvider();

    function loginACB() {
        signInWithPopup(auth, provider).catch(console.error);
    }

    return (
        <AuthenticationView
            model={props.model}
            onLogin={loginACB}
        />
    );
}