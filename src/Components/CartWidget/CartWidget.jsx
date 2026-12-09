import { useContext } from "react";
import { ShoppingCart } from "lucide-react";
import { CartContext } from "../../context/CartContext";
import "./CartWidget.css";
import Button from "../UI/Button";

// Cart Component that displays a shopping cart icon and an item count badge.
// The badge is only displayed when the cart contains items.
// Uses the reusable Button component with the "nav" variant.

function CartWidget() {
    const { getTotalQuantity } = useContext(CartContext);

    const cartItems = getTotalQuantity();

    return (
        <Button variant="nav" className="Cart" href="/cart">

            <ShoppingCart className="cart-icon" size={24} />

            {cartItems > 0 && (
                <span className="cart-badge">{cartItems}</span>
            )}

        </Button>
    );
}

export default CartWidget;