import "../style.css";

export function DetailsView(props) {
    // Add to menu handler fires a custom event if provided
    function handleAddToMenuACB() {
        console.log("Add to menu clicked for dish:", props.dishData.title, "(id:", props.dishData.id, ")");
        props.onAddToMenu();
        window.location.hash = "#/search";  // navigate after adding
    }

    function handleCancelACB() {
        window.location.hash = "#/search";
    }

    return (
        <div className="detailsContainer">
            <div className="detailsButtonsRow">
                <button onClick={handleAddToMenuACB} disabled={props.isDishInMenu}>
                    Add to menu
                </button>
                <button onClick={handleCancelACB}>
                    Cancel
                </button>
            </div>

            <h2 className="detailsTitle">{props.dishData.title}</h2>

            <img 
                src={props.dishData.image} 
                alt={props.dishData.title} 
                className="detailsImage"
            />

            <div className="priceBox">
                <div>Price: {props.dishData.pricePerServing}</div>
                <div>for {props.guests} guests: {props.dishData.pricePerServing * props.guests}</div>
            </div>

            <div className="ingredientsBox">
                {props.dishData.extendedIngredients.map(renderIngredientCB)}
            </div>

            <div className="instructionsBox">
                {props.dishData.instructions}
            </div>

            <div>
                <a href={props.dishData.sourceUrl} target="_blank">
                    More information
                </a>
            </div>

        </div>
    );

    // Callback for rendering each ingredient
    function renderIngredientCB(ingredient) {
        return (
            <div key={ingredient.id}>
                {ingredient.name}: {ingredient.amount} {ingredient.unit}
            </div>
        );
    }
}
