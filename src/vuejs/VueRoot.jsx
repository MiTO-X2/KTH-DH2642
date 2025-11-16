import { Summary }  from "./summaryPresenter.jsx";
import { Sidebar } from "./sidebarPresenter.jsx";
import { Search } from "./searchPresenter.jsx";
import { Details } from "./detailsPresenter.jsx";
import { SuspenseView } from "/src/views/suspenseView.jsx";

function VueRoot(props){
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
                <Search model={props.model} />
                <Details model={props.model} />
                <Summary model={props.model} />
            </div>
        </div>
    );
}

export { VueRoot }

