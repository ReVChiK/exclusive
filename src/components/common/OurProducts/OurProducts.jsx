import { Link } from "react-router-dom";
import { useProduct } from "../../../hooks/useProduct";

import Chapter from "../../UI/Chapter/Chapter";
import ProductCard from "../../common/ProductCard/ProductCard";

import { products } from "../../../data/data";

import "./products.scss";

function OurProducts() {
  // context
  const { addFavorite, addCart } = useProduct();
  return (
    <section className="products">
      <div className="products__container">
        <Chapter name="Our Products" />
        <div className="products__head">
          <h2 className="products__title">Explore Our Products</h2>
        </div>
        <div className="products__cards">
          {products.all.map((product) => (
            <ProductCard
              key={product.id}
              cardClass="product"
              {...product}
              onAddFavorite={() => addFavorite(product.id)}
              onAddCart={() => addCart(product.id)}
            />
          ))}
        </div>
        <Link to="/catalog" className="products__button-all">
          View All Products
        </Link>
      </div>
    </section>
  );
}

export default OurProducts;
