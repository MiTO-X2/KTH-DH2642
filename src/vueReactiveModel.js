import "/src/teacherFetch.js"; // protection against fetch() in infinite loops
import { reactive } from "vue";
import { model } from "/src/DinnerModel.js";

// Make the model reactive so Vue tracks property reads/writes
export const reactiveModel = reactive(model);

// Perform an initial search with default search parameters
reactiveModel.doSearch({});


// ------ for Lab debug purposes ----------
// making the reactive model available at the browser JavasScript Console
window.myModel= reactiveModel;

// making some example dishes available 
import {dishesConst} from "/src/dishesConst.js";
window.dishesConst= dishesConst;

// myModel.addToMenu(dishesConst[2]); //You can test with more/different dishes