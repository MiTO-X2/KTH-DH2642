import "../style.css";

export function SearchResultsView(props) {
    return (
        <div className="searchResultsContainer">
            {props.searchResults.map(renderDishCB)}
        </div>
    );

    function renderDishCB(dish) {
        function handleClickACB() {
            console.log("Search result clicked:", dish.title, "(id:", dish.id, ")");
            props.onDishClick(dish);
        }

        return (
            <span
                key={dish.id}
                className="searchResultItem"
                onClick={handleClickACB}
            >
                <img src={dish.image} alt={dish.title} height={100} />
                <div>{dish.title}</div>
            </span>
        );
    }
}