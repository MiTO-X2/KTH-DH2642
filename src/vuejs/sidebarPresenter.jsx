import { SidebarView } from "/src/views/sidebarView.jsx";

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
    return <SidebarView number={props.model.numberOfGuests}
                        dishes={props.model.dishes}
                        onNumberChange={changeNumberACB}
                        onDishInterest={dishInterestACB}
                        onDishRemove={dishRemoveACB}/>
}
