import { useContext, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { createOrder } from "../../firebase/orderService";
import "./Checkout.css";
import Button from "../UI/Button";

function Checkout() {
    const { cart, getTotal, clear } = useContext(CartContext);
    const { user, loading } = useAuth();
    const location = useLocation();

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        address: "",
        city: "",
    });

    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState("");
    const [orderId, setOrderId] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (processing) return;

        setProcessing(true);
        setError("");

        try {
            const orderData = {
                userId: user.uid,
                buyer: {
                    ...formData,
                    email: user.email,
                },
                items: cart.map((item) => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                })),
                total: getTotal(),
                status: "pending",
            };

            const newOrderId = await createOrder(orderData);

            setOrderId(newOrderId);
            clear();
        } catch (error) {
            console.error("Order creation error:", error);
            setError("Unable to place your order. Please try again.");
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return <p>Checking authentication...</p>;
    }

    if (!user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location.pathname }}
                replace
            />
        );
    }

    if (!orderId && cart.length === 0) {
        return <Navigate to="/cart" replace />;
    }

    if (orderId) {
        return (
            <section className="Checkout">
                <div className="Checkout-Confirmation">
                    <h1>Thank You for Your Purchase!</h1>
                    <p>Your order has been successfully placed.</p>
                    <p>Order ID: <strong>{orderId}</strong></p>
                </div>
            </section>
        );
    }

    return (
        <section className="Checkout">
            <h1>Checkout</h1>

            <div className="Checkout-Layout">
                <div className="Checkout-Form-Container">
                    <h2>Delivery Information</h2>

                    <form className="Checkout-Form" onSubmit={handleSubmit}>
                        <div className="Checkout-Field">
                            <label htmlFor="fullName">Full Name</label>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="Checkout-Field">
                            <label htmlFor="phone">Phone Number</label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="Checkout-Field">
                            <label htmlFor="address">Delivery Address</label>
                            <input
                                id="address"
                                name="address"
                                type="text"
                                value={formData.address}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="Checkout-Field">
                            <label htmlFor="city">City</label>
                            <input
                                id="city"
                                name="city"
                                type="text"
                                value={formData.city}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {error && <p className="Checkout-Error">{error}</p>}


                        <Button
                            variant="place-order"
                            type="submit"
                            className="Checkout-Submit"
                            disabled={processing}
                        >
                            {processing ? "Processing..." : "Place Order"}
                        </Button>

                    </form>
                </div>

                <aside className="Checkout-Summary">
                    <h2>Order Summary</h2>

                    {cart.map((item) => (
                        <div className="Checkout-Item" key={item.id}>
                            <div>
                                <p>{item.name}</p>
                                <span>Quantity: {item.quantity}</span>
                            </div>

                            <p>
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>
                        </div>
                    ))}

                    <div className="Checkout-Total">
                        <span>Total</span>
                        <span>${getTotal().toFixed(2)}</span>
                    </div>
                </aside>
            </div>
        </section>
    );
}

export default Checkout;
