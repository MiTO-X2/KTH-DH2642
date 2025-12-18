// initialize Firebase app
import { initializeApp } from "firebase/app";
import {getFirestore, doc, setDoc, getDoc, onSnapshot } from "firebase/firestore";
import { getAuth, onAuthStateChanged } from "firebase/auth";

// uncomment the following lines when you have your firebaseConfig. Understand what the lines are doing!
import {firebaseConfig} from "/src/firebaseConfig.js";
const app= initializeApp(firebaseConfig);
const db= getFirestore(app);
export const auth = getAuth(app);
window.db= db

// make doc and setDoc available at the Console for testing
window.doc= doc        
window.setDoc= setDoc


/* Replace NN with your TW2_TW3 group number! */
const COLLECTION="dinnerModel808";

export function connectToPersistence(model, watchFunction) {

    // Initially the model is not ready to persist
    model.ready = false;
    model.user = undefined; // undefined = auth not initialized yet

    let unsubscribeSnapshot = null;

    // ACB1: return a combination of properties we persist
    function readModelACB() {
        return [
            model.numberOfGuests,
            model.dishes,
            model.currentDishId
        ];
    }

    // ACB2: save the model to Firestore when anything changes
    function saveModelACB() {
        if (!model.ready || !model.user) return;   // avoid saving before initial read (skip until ready)

        const ref = doc(db, COLLECTION, model.user.uid);

        const dataToSave = {
            numberOfGuests: model.numberOfGuests,
            dishes: model.dishes,
            currentDishId: model.currentDishId
        };

        setDoc(ref, dataToSave, { merge: true });
    }

    // Install the side effect
    watchFunction(readModelACB, saveModelACB);

    function realtimeUpdateACB(snapshot) {
        const data = snapshot.data?.() ?? {};

        model.ready = false;

        model.numberOfGuests = data.numberOfGuests ?? 2;
        model.dishes = data.dishes ?? [];
        model.currentDishId = data.currentDishId ?? null;

        model.ready = true;
    }

    function errorACB(error) {
        console.error("Error reading Firestore:", error);
    }

    // Listen to authentication changes
    onAuthStateChanged(auth, (user) => {

        // Remove old Firestore listener
        if (unsubscribeSnapshot) {
            unsubscribeSnapshot();
            unsubscribeSnapshot = null;
        }

        model.user = user;

        if (user) {
            // User signed in -> read their data
            model.ready = false;
            const userDocRef = doc(db, COLLECTION, user.uid);

            // onSnapshot fires immediately with current data
            unsubscribeSnapshot = onSnapshot(userDocRef, realtimeUpdateACB, errorACB);
        } else {
            // User signed out, wipe data
            model.ready = false;
            model.numberOfGuests = 2;
            model.dishes = [];
            model.currentDishId = null;
            model.ready = true;
        }
    });
}