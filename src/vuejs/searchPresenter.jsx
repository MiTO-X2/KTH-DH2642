import { SearchFormView } from "../views/searchFormView.jsx";
import { SearchResultsView } from "../views/searchResultsView.jsx";
import { SuspenseView } from "../views/suspenseView.jsx";

export function Search(props) {
    function handleDishClickACB(dish) {
        props.model.setCurrentDishId(dish.id);
    }

    // Function to render search results or suspense
    function renderResults() {
        const { promise, error, data } = props.model.searchResultsPromiseState;

        if (data) {
            // Pass the search results to SearchResultsView
            return <SearchResultsView 
                        searchResults={data} 
                        onDishClick={handleDishClickACB}
                    />;
        } else {
            // Pass promise and error props to SuspenseView
            return <SuspenseView promise={promise} error={error} />;
        }
    }

    // Custom event handlers to update the model
    function handleTextChangeACB(newText) {
        props.model.setSearchQuery(newText);
    }

    function handleTypeChangeACB(newType) {
        props.model.setSearchType(newType);
    }

    function handleSearchClickACB() {
        props.model.doSearch({ 
            query: props.model.searchParams.query, 
            type: props.model.searchParams.type 
        });
    }

    return (
        <div>
            <SearchFormView 
                text={props.model.searchParams.query || ""} 
                type={props.model.searchParams.type || ""} 
                dishTypeOptions={["starter", "main course", "dessert"]}
                onTextChange={handleTextChangeACB}
                onTypeChange={handleTypeChangeACB}
                onSearchClick={handleSearchClickACB} 
            />
            {renderResults()}
        </div>
    );
}
