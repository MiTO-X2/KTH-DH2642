import "../style.css";

export function SearchFormView(props) {
    // Event handler for text input change
    function handleTextChangeACB(evt) {
        console.log("Search text changed to:", evt.target.value);
        props.onTextChange(evt.target.value); // custom event "text-change"
    }

    // Event handler for select change
    function handleTypeChangeACB(evt) {
        console.log("Dish type changed to:", evt.target.value);
        props.onTypeChange(evt.target.value); // custom event "type-change"
    }

    // Event handler for search button
    function handleSearchClickACB() {
        console.log("Search button clicked. Triggering search...");
        props.onSearchClick(); // custom event "search-click"
    }

    // Event handler for Summary button
    function handleSummaryClickACB() {
        console.log("Summary button clicked. Navigating to Summary view.");
        window.location.hash = "#/summary"; // navigate to summary
    }

    return (
        <div className="searchFormContainer">
            <input 
                type="text" 
                value={props.text || ""}   // fallback to empty string
                onChange={handleTextChangeACB}
                placeholder="Search..."
                className="searchInput"
            />

            <select value={props.type || ""} onChange={handleTypeChangeACB} className="searchSelect">
                <option value="">Choose:</option>
                {props.dishTypeOptions.map(renderOptionCB)}
            </select>

            <button onClick={handleSearchClickACB} className="searchButton">Search!</button>
            <button onClick={handleSummaryClickACB} className="searchButton summaryButton">Summary</button>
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

