import { sortDishes, dishType, menuPrice } from "/src/utilities.js";
import "/src/style.css";

export function SidebarView(props){
    const total = menuPrice(props.dishes) * props.number;

    function minusButtonACB() {
        console.log("Minus button clicked. Current number of guests:", props.number - 1);
        props.onNumberChange(props.number - 1); // fire custom event
    }

    function plusButtonACB() {
        console.log("Plus button clicked. Current number of guests:", props.number + 1);
        props.onNumberChange(props.number + 1); // fire custom event
    }

    function handleLogoutACB() {
        props.onLogout();
    }

    return (
        <div>
            <button onClick={minusButtonACB} disabled={props.number === 1}>-</button>
            {props.number}
            <button onClick={plusButtonACB}>+</button>

            <button 
                  style={{ float: "right" }} 
                  onClick={handleLogoutACB}
              >
                  Logout
              </button>

            <table>
                <tbody>
                    {
                        sortDishes(props.dishes).map(dishRowCB)
                    }

                    <tr>
                        <td></td>
                        <td>Total:</td>
                        <td></td>
                        <td className="alignRight">{total.toFixed(2)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );

    // Callback for mapping each dish
    function dishRowCB(dish) {
        function removeDishACB() {
            console.log("Remove dish clicked:", dish.title, "removed");
            props.onDishRemove(dish);
        }

        function dishLinkACB() {
            console.log("Dish link clicked:", dish.title, "(id:", dish.id, ") selected");
            props.onDishInterest(dish);
        }

        return (
            <tr key={dish.id}>
                <td>
                    <button onClick={removeDishACB}>x</button>
                </td>
                <td>
                    <a href="#/details" onClick={dishLinkACB}>{dish.title}</a>
                </td>
                <td>{dishType(dish)}</td>
                <td className="alignRight"
                    title={
                        `Price for ${props.number} guests: ` +
                        `${(dish.pricePerServing * props.number).toFixed(2)}\n` +
                        `(per person: ${dish.pricePerServing.toFixed(2)})`
                    }
                >
                    {(dish.pricePerServing * props.number).toFixed(2)}
                </td>
            </tr>
        );
    }
}
