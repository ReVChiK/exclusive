import "./productDetail.scss";

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProduct } from "../../hooks/useProduct";

import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";
import Button from "../../components/UI/Button/Button";

import ProductPreview from "../../components/common/ProductPreview/ProductPreview";
import ProductGallery from "../../components/common/ProductGallery/ProductGallery";
import ProductGalleryItem from "../../components/common/ProductGallery/ProductGalleryItem/ProductGalleryItem";
import ProductService from "../../components/common/ProductService/ProductService";

import FavoriteIcon from "@IMG/today_favorite_btn.svg";

import ProductDetailService_1 from "@IMG/productDetailService_1.svg";
import ProductDetailService_2 from "@IMG/productDetailService_2.svg";

import { products } from "../../data/data";
import Related from "../../components/common/Related/Related";

export default function ProductDetail() {
  // state
  const [count, setCount] = useState(1);
  const params = useParams();

  // context
  const { addFavorite } = useProduct();

  // variables
  const productsAll = products.all.concat(products.selling, products.today);
  const currentProduct = productsAll.find(
    (product) => product.id === parseInt(params.id),
  );

  // handlers
  const handlePlus = () => {
    setCount((prev) => prev + 1);
  };

  const handleMinus = () => {
    setCount((prev) => Math.max(1, prev - 1));
  };
  return (
    <>
      <Header />
      <section className="product">
        <div className="product__container">
          <div className="product__content">
            <ProductPreview productImage={currentProduct.productImage}>
              <ProductGallery>
                <ProductGalleryItem
                  productGalleryImage={currentProduct.productImage}
                />
              </ProductGallery>
            </ProductPreview>
            <div className="product__information">
              <div className="product__information-head">
                <h2 className="product__name">{currentProduct.productName}</h2>
                <div className="product__price">${currentProduct.priceNew}</div>
                <p className="product__description">
                  {currentProduct.productDescription}
                </p>
              </div>
              <div className="product__information-main">
                <div className="product__quantity">
                  <Button
                    buttonClass="product__quantity-button product__quantity-button--prev"
                    onClick={handleMinus}
                  >
                    <i className="fa-solid fa-minus"></i>
                  </Button>
                  <div className="product__quantity-count">{count}</div>
                  <Button
                    buttonClass="product__quantity-button product__quantity-button--next"
                    onClick={handlePlus}
                  >
                    <i className="fa-solid fa-plus"></i>
                  </Button>
                </div>
                <Link to="/" className="product__button-buy">
                  Buy Now
                </Link>
                <Button
                  buttonClass="product__button-favorite"
                  onClick={() => addFavorite(currentProduct.id)}
                >
                  <img
                    className="product__button-icon"
                    src={FavoriteIcon}
                    alt="Иконка"
                  />
                </Button>
              </div>
              <div className="product__information-foot">
                <ProductService
                  prServiceDetailImage={ProductDetailService_1}
                  prServiceTitle="Free Delivery"
                  prServiceLinkText="Enter your postal code for Delivery Availability"
                />
                <ProductService
                  prServiceDetailImage={ProductDetailService_2}
                  prServiceTitle="Return Delivery"
                  prServiceText="Free 30 Days Delivery Returns."
                  prServiceLinkText="Details"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Related />
      <Footer />
    </>
  );
}
