import { sortDishes, dishType, menuPrice } from "/src/utilities.js";
import "/src/style.css";

export function SidebarView(props){
    const total = menuPrice(props.dishes) * props.number;

    return (
        <div>
            <button disabled={props.number === 1}>-</button>
            {props.number}
            <button>+</button>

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
        return (
            <tr key={dish.id}>
                <td>
                    <button>x</button>
                </td>
                <td>
                    <a href="#">{dish.title}</a>
                </td>
                <td>{dishType(dish)}</td>
                <td className="alignRight">
                    {(dish.pricePerServing * props.number).toFixed(2)}
                </td>
            </tr>
        );
    }
}
