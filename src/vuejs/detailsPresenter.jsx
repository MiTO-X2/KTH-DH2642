import { DetailsView } from "../views/detailsView.jsx";
import { SuspenseView } from "../views/suspenseView.jsx";

export function Details(props) {
    const model = props.model;
    const { promise, error, data } = model.currentDishPromiseState;

    // Callback function to check if a dish is in the menu
    function isDishInMenuCB(dish) {
        return dish.id === data.id;
    }

    // Conditional rendering based on the current dish promise state
    if (data) {
        // Compute if current dish is in the menu using the callback
        const isDishInMenu = model.dishes.find(isDishInMenuCB) !== undefined;

        return (
            <DetailsView
                dishData={data}                 // Current dish
                guests={model.numberOfGuests}   // Number of guests
                isDishInMenu={isDishInMenu}     // True if dish is already in menu
            />
        );
    } else {
        // Pass promise and error to SuspenseView
        return <SuspenseView promise={promise} error={error} />;
    }
}
