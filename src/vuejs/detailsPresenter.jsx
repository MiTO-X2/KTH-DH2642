import { DetailsView } from "../views/detailsView.jsx";
import { SuspenseView } from "../views/suspenseView.jsx";

export function Details(props) {
    const model = props.model;

    // Conditional rendering based on the current dish promise state
    if (model.currentDishPromiseState.data) {
        return <DetailsView />;
    } else {
        return <SuspenseView />;
    }
}