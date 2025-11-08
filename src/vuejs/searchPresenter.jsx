import { SearchFormView } from "../views/searchFormView.jsx";
import { SearchResultsView } from "../views/searchResultsView.jsx";
import { SuspenseView } from "../views/suspenseView.jsx";

export function Search(props) {
    // Extract the promise state object from the reactive model
    const searchResultsState = props.model.searchResultsPromiseState;

    // Conditional rendering logic for the results
    const renderResults = () => {
        if (searchResultsState.data) {
            // Data exists → show search results
            return <SearchResultsView />;
        } else {
            // No data yet → show suspense view
            return <SuspenseView />;
        }
    };

    return <div><SearchFormView />{renderResults()}</div>;
}
