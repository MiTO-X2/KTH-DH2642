import { SidebarView } from "/src/views/sidebarView.jsx";

export function Sidebar(props) {
    return <SidebarView number={props.model.numberOfGuests}
                        dishes={props.model.dishes}
                        onNumberChange={console.log}
                        onDishChosen={console.log}
                        onRemoveDish={console.log}/>
}
