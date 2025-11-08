import { PROXY_URL, PROXY_KEY} from "./apiConfig.js";

export function searchDishes(searchParams) {

    // Turn searchParams into a query string
    const queryString = new URLSearchParams(searchParams).toString();

    // Only add "?" if queryString is non-empty
    const url = PROXY_URL + "/recipes/complexSearch" + (queryString ? "?" + queryString : "");

    return fetch(url, {
        method: "GET",
        headers: {
            "X-DH2642-Key": PROXY_KEY,
            "X-DH2642-Group": "808",
        }
    })
    .then(gotResponseACB)
    .then(gotJSONACB);
}

export function getMenuDetails(ids_array) {

    // Prepare query string object: { ids: ids_array }
    const queryString = new URLSearchParams({ ids: ids_array }).toString();

    const url = PROXY_URL + "/recipes/informationBulk" + "?" + queryString;

    return fetch(url, {
        method: "GET",
        headers: {
            "X-DH2642-Key": PROXY_KEY,
            "X-DH2642-Group": "808",
        }
    })
    .then(gotResponseACB);
}

export function getDishDetails(dishID) {
    // Call getMenuDetails with an array containing one element
    return getMenuDetails([dishID])
        .then(firstElementACB);
}

function firstElementACB(resultArray) {
    // resultArray is an array of dish objects
    // Return the first dish (or undefined if empty)
    return resultArray[0];
}


function gotResponseACB(response) {
    // Check HTTP status
    if (!response.ok) {
        // Any non-200 status → reject the promise
        throw new Error("API responded with status " + response.status);
    }

    // If OK → return JSON promise, convert HTTP response → JS Object
    return response.json();     
}

function gotJSONACB(json) {
    // Return the dish results array
    return json.results;         
}