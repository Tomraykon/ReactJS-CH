import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import Button from "../UI/Button";
import "./Cart.css";

function Cart() {
    const { cart, removeItem, clear, getTotal } = useContext(CartContext);

    if (cart.length === 0) {
        return (
            <div className="ShoppingCart ShoppingCart-Empty">
                <h1>Your Cart is Empty</h1>
                <p>You haven't added any products yet.</p>

                <Button
                    text="Continue Shopping"
                    variant="cart-continue"
                    href="/"
                />
            </div>
        );
    }

    return (
        <div className="ShoppingCart">
            <div className="ShoppingCart-Layout">

                <section className="ShoppingCart-Products">
                    <h1 className="ShoppingCart-Title">My Cart</h1>

                    <div className="ShoppingCart-Items">
                        {cart.map((item) => (
                            <div className="ShoppingCart-Item" key={item.id}>

                                <div className="ShoppingCart-Item-Image">
                                    <img src={item.img} alt={item.name} />
                                </div>

                                <div className="ShoppingCart-Item-Info">
                                    <h3>{item.name}</h3>

                                    <p>Quantity: {item.quantity}</p>

                                    <p>
                                        Unit Price: ${item.price}
                                    </p>

                                    <Button
                                        text="Remove"
                                        variant="cart-remove"
                                        onClick={() => removeItem(item.id)}
                                    />
                                </div>

                                <div className="ShoppingCart-Item-Subtotal">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>

                            </div>
                        ))}
                    </div>
                </section>

                <aside className="ShoppingCart-Summary">
                    <h2>Order Summary</h2>

                    <div className="ShoppingCart-Summary-Row">
                        <span>Total for Items</span>
                        <span>${getTotal().toFixed(2)}</span>
                    </div>

                    <div className="ShoppingCart-Summary-Total">
                        <span>Subtotal ({cart.reduce((total, item) => total + item.quantity, 0)} items)</span>
                        <span>${getTotal().toFixed(2)}</span>
                    </div>

                    <div className="ShoppingCart-Summary-Buttons">

                        <Button
                            text="PROCEED TO CHECKOUT"
                            variant="cart-continue"
                            href="/checkout"
                        />

                    </div>
                </aside>

            </div>
        </div>
    );
}

export default Cart;