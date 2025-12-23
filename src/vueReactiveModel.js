import "/src/teacherFetch.js"; // protection against fetch() in infinite loops
import { reactive, watch } from "vue";
import { model } from "/src/DinnerModel.js";
import { connectToPersistence } from "/src/firestoreModel.js";

// Make the model reactive so Vue tracks property reads/writes
export const reactiveModel = reactive(model);

// Connect model to firebase persistence
connectToPersistence(reactiveModel, watch);

// Perform an initial search with default search parameters
reactiveModel.doSearch({});

// ACB1: return the reactive property to watch
function getCurrentDishIdACB() {
    return reactiveModel.currentDishId;
}

// ACB2: call the side effect when it changes
function currentDishSideEffectACB() {
    reactiveModel.currentDishEffect();
}

// Watch currentDishId for changes
watch(getCurrentDishIdACB, currentDishSideEffectACB);

// Search-as-you-type with debouncing
let searchTimeout = null;

// Watch searchParams deeply (query + type)
watch(
    function() {
        return [reactiveModel.searchParams.query, reactiveModel.searchParams.type];
    },
    searchParamsChangedACB
);

function searchParamsChangedACB() {
    // Clear previous scheduled search
    if (searchTimeout) {
        clearTimeout(searchTimeout);
    }

    // Schedule a new search after 1 second
    searchTimeout = setTimeout(function() {
        console.log("AUTO SEARCH TRIGGERED:", reactiveModel.searchParams);
        reactiveModel.doSearch(reactiveModel.searchParams);
    }, 1000);
}

// ------ for Lab debug purposes ----------
// making the reactive model available at the browser JavasScript Console
window.myModel= reactiveModel;

// making some example dishes available 
import {dishesConst} from "/src/dishesConst.js";
window.dishesConst= dishesConst;

// myModel.addToMenu(dishesConst[2]); //You can test with more/different dishes