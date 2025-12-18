import { h } from 'vue';
import { Summary }  from "./summaryPresenter.jsx";
import { Sidebar } from "./sidebarPresenter.jsx";
import { Search } from "./searchPresenter.jsx";
import { Details } from "./detailsPresenter.jsx";
import { SuspenseView } from "/src/views/suspenseView.jsx";
import { AuthenticationPresenter } from "./authenticationPresenter.jsx";
import { createRouter, createWebHashHistory, RouterView } from "vue-router";

function VueRoot(props){
    // Auth not yet initialized
    if (props.model.user === undefined) {
        return <SuspenseView promise="Initializing authentication..." />;
    }

    // User is signed out -> show login UI
    if (props.model.user === null) {
        return <AuthenticationPresenter model={props.model} />;
    }

    // If the model is not ready, show a loading image via SuspenseView
    if (!props.model.ready) {
        return <SuspenseView promise={"Loading app..."} />;
    }

    // Once the model is ready, render the full app
    return (
        <div class="flexParent">
            <div class="sidebar">
                <Sidebar model={props.model} />
            </div>

            <div class="mainContent">
                <RouterView />     {/* router will render Search OR Details OR Summary */}
            </div>
        </div>
    );
}

function wrap(Component, model) {
    return { render() { return h(Component, { model }); } };
}

function makeRouter(model) {
    return createRouter({
        history: createWebHashHistory(),
        routes: [
            { path: '/', component: wrap(Search, model) },
            { path: '/search', component: wrap(Search, model) },
            { path: '/details', component: wrap(Details, model) },
            { path: '/summary', component: wrap(Summary, model) }
        ]
    });
}

export { VueRoot, makeRouter };