import { createApp, h } from "vue";
window.React= {createElement:h};  // needed in the lab because it works with both React and Vue

import { reactiveModel } from "/src/vueReactiveModel.js";
import { VueRoot, makeRouter } from "/src/vuejs/vueRoot.jsx";


// create the root JSX that renders the app and pass the reactive model as prop
const rootJSX = <VueRoot model={reactiveModel} />;

// mount the app in the browser page. Test at http://localhost:8080/vue.html
const app= createApp(function render(){ return rootJSX;});

app.use(makeRouter(reactiveModel));
app.mount('#root'); 


