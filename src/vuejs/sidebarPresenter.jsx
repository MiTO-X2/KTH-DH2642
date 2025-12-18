import { SidebarView } from "/src/views/sidebarView.jsx";
import { auth } from "/src/firestoreModel.js";
import { signOut } from "firebase/auth";

export function Sidebar(props) {
    // ACB to handle the custom event for number of guests
    function changeNumberACB(newNumber) {
        props.model.setNumberOfGuests(newNumber);
    }

    function dishInterestACB(dish) {
        // dish is the object passed from the View
        props.model.setCurrentDishId(dish.id); 
    }

    function dishRemoveACB(dish) {
        props.model.removeFromMenu(dish); 
    }

    function logoutACB() {
        signOut(auth).catch(console.error);
    }

    return <SidebarView number={props.model.numberOfGuests}
                        dishes={props.model.dishes}
                        onNumberChange={changeNumberACB}
                        onDishInterest={dishInterestACB}
                        onDishRemove={dishRemoveACB}
                        onLogout={logoutACB}/>
}
