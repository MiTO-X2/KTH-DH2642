export function SearchFormView(props) {
    // Event handler for text input change
    function handleTextChangeACB(evt) {
        props.onTextChange(evt.target.value); // custom event "text-change"
    }

    // Event handler for select change
    function handleTypeChangeACB(evt) {
        props.onTypeChange(evt.target.value); // custom event "type-change"
    }

    // Event handler for search button
    function handleSearchClickACB() {
        props.onSearchClick(); // custom event "search-click"
    }

    return (
        <div>
            <input 
                type="text" 
                value={props.text || ""}   // fallback to empty string
                onChange={handleTextChangeACB}
            />

            <select value={props.type || ""} onChange={handleTypeChangeACB}>
                <option value="">Choose:</option>
                {props.dishTypeOptions.map(renderOptionCB)}
            </select>

            <button onClick={handleSearchClickACB}>Search!</button>
        </div>
    );

    // Callback function for array rendering
    function renderOptionCB(optionStrng, index) {
        return (
            <option key={index} value={optionStrng}>
                {optionStrng}
            </option>
        );
    }
}

