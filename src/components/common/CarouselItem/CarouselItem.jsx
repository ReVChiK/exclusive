import { Link } from "react-router-dom";

function CarouselItem(props) {
  const { brandUrl, productText, productSale, productUrl } = props;
  return (
    <article className="advertisement__item">
      <div className="advertisement__information">
        <div className="advertisement__category">
          <img
            className="advertisement__category-image"
            src={brandUrl}
            alt="Иконка"
          />
          <div className="advertisement__category-text">{productText}</div>
        </div>
        <h2 className="advertisement__title">{productSale}</h2>
        <Link className="advertisement__link" to="/catalog">
          Shop Now
        </Link>
      </div>
      <img
        className="advertisement__image"
        src={productUrl}
        alt="Изображение"
      />
    </article>
  );
}

export default CarouselItem;
