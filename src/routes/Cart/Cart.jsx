import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./cart.scss";
import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";
import CartItem from "../../components/UI/CartItem/CartItem";

import { products } from "../../data/data";
import { useProduct } from "../../hooks/useProduct";

export default function Cart() {
  // context
  const { cart, deleteCart } = useProduct();

  // variables
  const productsAll = products.all.concat(products.selling, products.today);
  const cartProduct = productsAll.filter((product) =>
    cart.includes(product.id),
  );

  return (
    <>
      <Header />
      <section className="cart">
        <div className="cart__container">
          {cart.length > 0 ? (
            <>
              <div className="cart__list">
                <div className="cart__head">
                  <div className="cart__head-item">Product</div>
                  <div className="cart__head-item">Price</div>
                  <div className="cart__head-item">Quantity</div>
                  <div className="cart__head-item">Subtotal</div>
                </div>
                {cartProduct.map((product) => (
                  <CartItem
                    key={product.id}
                    {...product}
                    price={product.priceNew}
                    deleteItem={() => deleteCart(product.id)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="cart__empty">
              <h2 className="cart__empty-title">Your shopping cart is empty</h2>
              <Link to="/catalog" className="cart__empty-link">
                Return to Shop
              </Link>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
