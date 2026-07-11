import { useProduct } from "../../../hooks/useProduct";
import "./related.scss";

import Chapter from "../../UI/Chapter/Chapter";
import ProductCard from "../ProductCard/ProductCard";

import { products } from "../../../data/data";

function Related() {
  //context
  const { addFavorite, addCart } = useProduct();
  // varibales
  const relatedProducts = products.all.slice(0, 4);
  return (
    <section className="related">
      <div className="related__container">
        <Chapter name="Related Item" />
        <div className="related__cards">
          {relatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              cardClass="related"
              {...product}
              onAddFavorite={() => addFavorite(product.id)}
              onAddCart={() => addCart(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Related;
