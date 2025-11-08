import { DetailsView } from "../views/detailsView.jsx";
import { SuspenseView } from "../views/suspenseView.jsx";

export function Details(props) {
    const { promise, error } = props.model.currentDishPromiseState;

    // Callback function to check if a dish is in the menu
    function isDishInMenuCB(dish) {
        return dish.id === props.model.currentDishPromiseState.data?.id;
    }

    function handleAddToMenuACB() {
        // Call the model method to add the dish to the menu
        props.model.addToMenu(props.model.currentDishPromiseState.data);
    }


    // Conditional rendering based on the current dish promise state
    if (props.model.currentDishPromiseState.data) {
        // Compute if current dish is in the menu using the callback
        const isDishInMenu = props.model.dishes.find(isDishInMenuCB) !== undefined;

        return (
            <DetailsView
                dishData={props.model.currentDishPromiseState.data}  // Current dish
                guests={props.model.numberOfGuests}                  // Number of guests
                isDishInMenu={isDishInMenu}                          // True if dish is already in menu
                onAddToMenu={handleAddToMenuACB}
            />
        );
    } else {
        // Pass promise and error to SuspenseView
        return <SuspenseView promise={promise} error={error} />;
    }
}
