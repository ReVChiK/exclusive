import { useRef, useState, useLayoutEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useProduct } from "../../../hooks/useProduct";

import Chapter from "../../UI/Chapter/Chapter";
import Timer from "../../common/Timer/Timer";
import ProductCard from "../ProductCard/ProductCard";
import Manipulation from "../../features/Manipulation/Manipulation";

import { products } from "../../../data/data";

import "./today.scss";

function Today() {
  // state
  const [step, setStep] = useState(0);
  const [elementWidth, setElementWidth] = useState(0);
  const elementRef = useRef(null);

  // context
  const { addFavorite, addCart } = useProduct();

  // variables
  const productsPreview = Math.floor(elementWidth / 270);
  console.log(elementWidth);
  console.log(productsPreview);
  const itemsCount = products.today.length;
  const maxStep = Math.max(0, itemsCount - productsPreview);

  const STEP_PX =
    productsPreview < 4
      ? elementWidth / 1.3 / productsPreview
      : (elementWidth + 30) / productsPreview;

  // handlers
  const handleClickPrev = () => {
    setStep((s) => Math.max(0, s - 1));
  };

  const handleClickNext = () => {
    setStep((s) => (s < maxStep ? s + 1 : 0));
  };

  // effects
  useLayoutEffect(() => {
    if (elementRef.current) {
      const rect = elementRef.current.getBoundingClientRect();
      setElementWidth(rect.width);
    }
  }, [elementRef]);

  return (
    <section className="today">
      <div className="today__container">
        <Chapter name="Today’s" />
        <div className="today__head">
          <div className="today__head-item">
            <h2 className="today__title">Flash Sales</h2>
            <Timer
              timerClass="today__timer"
              timerDaysClass="today__days"
              timerHoursClass="today__hours"
              timerMinutesClass="today__minutes"
              timerSecondsClass="today__seconds"
              isDivider={true}
            />
          </div>
          <div className="today__head-item">
            <Manipulation
              onClickPrev={handleClickPrev}
              onClickNext={handleClickNext}
              manipulationClass="today"
            />
          </div>
        </div>
        <div className="today__cards">
          <div
            className="today__cards-layout"
            ref={elementRef}
            style={{ transform: `translate(-${step * STEP_PX}px)` }}
          >
            {products.today.map((product) => (
              <ProductCard
                key={product.id}
                cardClass="today"
                {...product}
                onAddFavorite={() => addFavorite(product.id)}
                onAddCart={() => addCart(product.id)}
              />
            ))}
          </div>
        </div>
        <Link to="/catalog" className="today__button-all">
          View All Products
        </Link>
      </div>
    </section>
  );
}

export default Today;
