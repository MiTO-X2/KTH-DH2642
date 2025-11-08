/* 
   The Model keeps the state of the application (Application State). 
   It is an abstract object, i.e. it knows nothing about graphics and interaction.
*/
import { searchDishes } from "./dishSource.js";
import { resolvePromise } from "./resolvePromise.js";

export const model = {  
    numberOfGuests: 2,
    dishes: [],
    currentDishId: null,            // null means "intentionally empty"
    searchParams: {},               // Stores the search query and type
    searchResultsPromiseState: {},  // Stores the promise state object for a search.

    setCurrentDishId(dishId){
        this.currentDishId= dishId;
    },
    
    setNumberOfGuests(number){
        if(Number.isInteger(number) && number > 0)
            this.numberOfGuests = number;
        else
            throw new Error("number of guests not a positive integer");
    },
    
    addToMenu(dishToAdd){
        // array spread syntax exercise
        // It sets this.dishes to a new array [   ] where we spread (...) the elements of the existing this.dishes
        this.dishes= [...this.dishes, dishToAdd];
    },

    // filter callback exercise
    removeFromMenu(dishToRemove){
        function shouldWeKeepDishCB(dish){
            return dish.id !== dishToRemove.id;
        }
        this.dishes= this.dishes.filter(shouldWeKeepDishCB);
    },
    
    setSearchQuery(query) {
        // Updates the query property of searchParams
        this.searchParams.query = query;
    },

    setSearchType(type) {
        // Updates the type property of searchParams
        this.searchParams.type = type;
    },

    doSearch(params) {
        // searchDishes(params) returns a promise for an array of dishes
        const prms = searchDishes(params);

        // Stores the promise in the state object
        // Updates data when the promise resolves
        // Updates error if the promise rejects
        // Handles race conditions automatically
        resolvePromise(prms, this.searchResultsPromiseState);
    }, 

    // more methods will be added here, don't forget to separate them with comma!
};

