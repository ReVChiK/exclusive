import { Link } from "react-router-dom";

import FavoriteIcon from "@IMG/today_favorite_btn.svg";
import FavoriteDeleteIcon from "@IMG/favorite_delete_btn.svg";
import Button from "../../UI/Button/Button";

function ProductCard(props) {
  const {
    id,
    isSale,
    isNew,
    isWish,
    saleValue,
    productImage,
    productName,
    priceNew,
    priceOld,
    cardClass,
    onAddFavorite,
    onDeleteFavorite,
    onAddCart,
  } = props;

  return (
    <article className={`${cardClass}__card`}>
      <div className={`${cardClass}__card-top`}>
        {isSale ? (
          <div className={`${cardClass}__card-sale`}>-{saleValue}%</div>
        ) : null}
        {isNew ? <div className={`${cardClass}__card-new`}>New</div> : null}
        {isWish ? (
          <Button
            buttonClass={`${cardClass}__card-button`}
            isSubmit={false}
            onClick={() => onDeleteFavorite(id)}
          >
            <img
              className={`${cardClass}__card-icon`}
              src={FavoriteDeleteIcon}
              alt="Иконка"
            />
          </Button>
        ) : (
          <Button
            buttonClass={`${cardClass}__card-button`}
            isSubmit={false}
            onClick={() => onAddFavorite(id)}
          >
            <img
              className={`${cardClass}__card-icon`}
              src={FavoriteIcon}
              alt="Иконка"
            />
          </Button>
        )}

        <img
          className={`${cardClass}__card-image`}
          src={productImage}
          alt="Изображение товара"
        />
        <Button
          buttonClass={`${cardClass}__card-cart`}
          buttonText="Add to cart"
          isSubmit={false}
          onClick={() => onAddCart(id)}
        />
      </div>
      <div className={`${cardClass}__card-information`}>
        <Link to={`/product/${id}`} className={`${cardClass}__card-name`}>
          {productName}
        </Link>
        <div className={`${cardClass}__card-prices`}>
          {isSale ? (
            <>
              <span
                className={`${cardClass}__card-price ${cardClass}__card-price--new`}
              >
                ${priceNew}
              </span>
              <span
                className={`${cardClass}__card-price ${cardClass}__card-price--old`}
              >
                ${priceOld}
              </span>
            </>
          ) : (
            <span
              className={`${cardClass}__card-price ${cardClass}__card-price--new`}
            >
              ${priceNew}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
