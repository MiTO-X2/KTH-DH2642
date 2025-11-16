// initialize Firebase app
import { initializeApp } from "firebase/app";
import {getFirestore, doc, setDoc, getDoc} from "firebase/firestore";

// uncomment the following lines when you have your firebaseConfig. Understand what the lines are doing!
import {firebaseConfig} from "/src/firebaseConfig.js";
const app= initializeApp(firebaseConfig);
const db= getFirestore(app);
window.db= db

// make doc and setDoc available at the Console for testing
window.doc= doc        
window.setDoc= setDoc


/* Replace NN with your TW2_TW3 group number! */
const COLLECTION="dinnerModel808";

export function connectToPersistence(model, watchFunction) {

    // Initially the model is not ready to persist
    model.ready = false;

    function dishToIdCB(dish) {
        return { id: dish.id };
    }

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
        if (!model.ready) return;   // avoid saving before initial read (skip until ready)

        const dataToSave = {
            numberOfGuests: model.numberOfGuests,
            dishes: model.dishes.map(dishToIdCB),
            currentDishId: model.currentDishId
        };

        setDoc(ref, dataToSave, { merge: true });
    }

    // Install the side effect
    watchFunction(readModelACB, saveModelACB);

    // Read model from Firestore initially
    const ref = doc(db, COLLECTION, "myDocument");

    function readFromFirestoreACB(snapshot) {
        const data = snapshot.data?.() ?? {};

        model.numberOfGuests = data.numberOfGuests ?? 2;
        model.dishes = data.dishes ?? [];
        model.currentDishId = data.currentDishId ?? null;

        model.ready = true;
    }

    function errorACB(error) {
        console.error("Error reading Firestore:", error);
    }

    getDoc(ref).then(readFromFirestoreACB).catch(errorACB);
}