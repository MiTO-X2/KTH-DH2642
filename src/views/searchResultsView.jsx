import "../style.css";

export function SearchResultsView(props) {
    if (props.searchResults.length === 0) {
        return (
            <div className="noResultsMessage">
                ❌ No dishes found.<br/>
                Try another search or dish type.
            </div>
        );
    }
    
    return (
        <div className="searchResultsContainer">
            {props.searchResults.map(renderDishCB)}
        </div>
    );

    function renderDishCB(dish) {
        function handleDishClickACB() {
            console.log("Search result clicked:", dish.title, "(id:", dish.id, ")");
            props.onDishClick(dish);
            window.location.hash = "#/details"; // navigate to details view
        }

        return (
            <span
                key={dish.id}
                className="searchResultItem"
                onClick={handleDishClickACB}
            >
                <img src={dish.image} alt={dish.title} height={100} />
                <div>{dish.title}</div>
            </span>
        );
    }
}