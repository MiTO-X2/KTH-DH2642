export function DetailsView(props) {
    // Add to menu handler fires a custom event if provided
    function handleAddToMenuACB() {
        console.log("Add to menu clicked for dish:", props.dishData.title, "(id:", props.dishData.id, ")");
        props.onAddToMenu();
    }

    return (
        <div className="detailsView">
            <h2>{props.dishData.title}</h2>

            <img src={props.dishData.image} alt={props.dishData.title} height={200} />

            <p>Price per person: {props.dishData.pricePerServing.toFixed(2)}</p>
            <p>Total for {props.guests} guests: {(props.dishData.pricePerServing * props.guests).toFixed(2)}</p>

            <h3>Ingredients</h3>
            <ul>
                {props.dishData.extendedIngredients.map(renderIngredientCB)}
            </ul>

            <h3>Instructions</h3>
            <p>{props.dishData.instructions}</p>

            {props.dishData.sourceUrl && (
                <p>
                    <a href={props.dishData.sourceUrl} target="_blank" rel="noreferrer">
                        View full recipe
                    </a>
                </p>
            )}

            {/* Always render "Add to menu" text, disable if already in menu */}
            <button onClick={handleAddToMenuACB} disabled={props.isDishInMenu}>
                Add to menu
            </button>

            <button>Cancel</button>
        </div>
    );

    // Callback for rendering each ingredient
    function renderIngredientCB(ingredient) {
        return (
            <li key={ingredient.id}>
                {ingredient.name}: {ingredient.amount} {ingredient.unit}
            </li>
        );
    }
}
