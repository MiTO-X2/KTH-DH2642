import "../style.css";

export function SearchResultsView(props) {
    return (
        <div>
            {props.searchResults.map(renderDishCB)}
        </div>
    );
    
    function renderDishCB(dish) {
        function handleClickACB() {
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