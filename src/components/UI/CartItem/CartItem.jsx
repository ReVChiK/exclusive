import { useState } from "react";
import Button from "../Button/Button";

function CartItem({ productImage, productName, price, deleteItem }) {
  const [count, setCount] = useState(1);

  const handlePlus = () => {
    setCount((prev) => prev + 1);
  };

  const handleMinus = () => {
    setCount((prev) => Math.max(1, prev - 1));
  };
  return (
    <article className="cart__item">
      <Button buttonClass="cart__item-close" onClick={deleteItem}>
        <i className="fa-solid fa-xmark"></i>
      </Button>
      <div className="cart__item-product">
        <img className="cart__item-image" src={productImage} />
        <div className="cart__item-name">{productName}</div>
      </div>
      <div className="cart__item-price">${price}</div>
      <div className="cart__item-quantity">
        <Button buttonClass="cart__item-button" onClick={handleMinus}>
          <i className="fa-solid fa-minus"></i>
        </Button>
        <div className="cart__item-count">{count}</div>
        <Button buttonClass="cart__item-button" onClick={handlePlus}>
          <i className="fa-solid fa-plus"></i>
        </Button>
      </div>
      <div className="cart__item-total">${count * price}</div>
    </article>
  );
}

export default CartItem;
