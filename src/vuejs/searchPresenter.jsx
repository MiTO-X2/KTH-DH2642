import { SearchFormView } from "../views/searchFormView.jsx";
import { SearchResultsView } from "../views/searchResultsView.jsx";
import { SuspenseView } from "../views/suspenseView.jsx";

export function Search(props) {
    const model = props.model;

    const dishTypeOptions = ["starter", "main course", "dessert"];

    // Function to render search results or suspense
    function renderResults() {
        const { promise, error, data } = model.searchResultsPromiseState;

        if (data) {
            // Pass the search results to SearchResultsView
            return <SearchResultsView searchResults={data} />;
        } else {
            // Pass promise and error props to SuspenseView
            return <SuspenseView promise={promise} error={error} />;
        }
    }

    return (
        <div>
            <SearchFormView 
                text={model.searchParams.query || ""} 
                type={model.searchParams.type || ""} 
                dishTypeOptions={dishTypeOptions} 
            />
            {renderResults()}
        </div>
    );
}
