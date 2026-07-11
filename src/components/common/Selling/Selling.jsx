import { Link } from "react-router-dom";
import { useProduct } from "../../../hooks/useProduct";
import Chapter from "../../UI/Chapter/Chapter";
import ProductCard from "../../common/ProductCard/ProductCard";

import { products } from "../../../data/data";

import "./selling.scss";

function Selling() {
  // context
  const { addFavorite, addCart } = useProduct();
  // variables
  const sellingProducts = products.selling.slice(0, 4);

  return (
    <section className="selling">
      <div className="selling__container">
        <Chapter name="This Month" />
        <div className="selling__head">
          <h2 className="selling__title">Best Selling Products</h2>
          <Link to="/catalog" className="selling__link">
            View All
          </Link>
        </div>
        <div className="selling__cards">
          <div className="selling__cards-layout">
            {sellingProducts.map((product) => (
              <ProductCard
                key={product.id}
                cardClass="selling"
                {...product}
                onAddFavorite={() => addFavorite(product.id)}
                onAddCart={() => addCart(product.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Selling;
