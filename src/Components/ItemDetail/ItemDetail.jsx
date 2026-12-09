import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import ItemCount from "../ItemCount/ItemCount";
import "./ItemDetail.css";

function ItemDetail({ product }) {
  const { cart, addItem } = useContext(CartContext);

  const cartItem = cart.find((item) => item.id === product.id);

  const availableStock = product.stock - (cartItem?.quantity || 0);

  const handleAdd = (quantity) => {
    addItem(product, quantity);
  };

  return (
    <div className="ItemDetail">
      <div className="ItemDetail-Image">
        <img src={product.img} alt={product.name} />
      </div>

      <div className="ItemDetail-Info">
        <span className="ItemDetail-Category">
          {product.category}
        </span>

        <h1 className="ItemDetail-Name">
          {product.name}
        </h1>

        <p className="ItemDetail-Price">
          ${product.price}
        </p>

        <p className="ItemDetail-Description">
          {product.description}
        </p>

        <div className="ItemDetail-Stock">
          <span>Availability:</span>
          <span>
            {availableStock > 0
              ? `${availableStock} Units Available`
              : "Out of stock"}
          </span>
        </div>

        <div className="ItemDetail-Additional">
          <p>Platform: PlayStation</p>
        </div>

        <ItemCount
          stock={availableStock}
          onAdd={handleAdd}
        />
      </div>
    </div>
  );
}

export default ItemDetail;