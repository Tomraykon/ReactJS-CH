
import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addItem = (item, quantity) => {
    setCart((prevCart) => {
      const itemExists = prevCart.find(
        (product) => product.id === item.id
      );

      const currentQuantity = itemExists
        ? itemExists.quantity
        : 0;

      const availableStock = item.stock - currentQuantity;

      if (quantity > availableStock) {
        alert(`Only ${availableStock} units available.`);
        return prevCart;
      }

      if (itemExists) {
        return prevCart.map((product) =>
          product.id === item.id
            ? { ...product, quantity: product.quantity + quantity }
            : product
        );
      }

      return [
        ...prevCart,
        { ...item, quantity }
      ];
    });
  };

  const removeItem = (itemId) => {
    setCart((prevCart) =>
      prevCart.filter((product) => product.id !== itemId)
    );
  };

  const clear = () => {
    setCart([]);
  };

  const isInCart = (id) => {
    return cart.some((product) => product.id === id);
  };

  const getTotalQuantity = () => {
    return cart.reduce(
      (total, product) => total + product.quantity,
      0
    );
  };

  const getTotal = () => {
    return cart.reduce(
      (total, product) => total + product.price * product.quantity,
      0
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clear,
        isInCart,
        getTotalQuantity,
        getTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
