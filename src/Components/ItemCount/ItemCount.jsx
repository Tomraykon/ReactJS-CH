
import { useState, useEffect } from "react";
import Button from "../UI/Button";
import "./ItemCount.css";

function ItemCount({ stock, onAdd }) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(stock > 0 ? 1 : 0);
  }, [stock]);

  const handleIncrease = () => {
    if (quantity < stock) {
      setQuantity((prevQuantity) => prevQuantity + 1);
    }
  };

  const handleDecrease = () => {
    if (quantity > 0) {
      setQuantity((prevQuantity) => prevQuantity - 1);
    }
  };

  const handleAdd = () => {
    if (quantity > 0 && quantity <= stock) {
      onAdd(quantity);
      setQuantity(stock > 0 ? 1 : 0);
    }
  };

  return (
    <div className="ItemCount">

      <div className="ItemCount-Controls">

        <Button
          text="-"
          variant="itemcount"
          onClick={handleDecrease}
          disabled={quantity <= 0}
        />

        <span className="ItemCount-Quantity">
          {quantity}
        </span>

        <Button
          text="+"
          variant="itemcount"
          onClick={handleIncrease}
          disabled={quantity >= stock}
        />

      </div>

      <Button
        text="Add to Cart"
        variant="addtocart"
        onClick={handleAdd}
        disabled={quantity === 0 || stock === 0}
      />

    </div>
  );
}

export default ItemCount;
