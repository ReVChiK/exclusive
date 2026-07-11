import { products } from "../../../data/data";
import { useProduct } from "../../../hooks/useProduct";
import ProductCard from "../ProductCard/ProductCard";

function CatalogList() {
  // context
  const { addFavorite, addCart } = useProduct();
  // varibales
  const productsAll = products.all.concat(products.selling, products.today);
  return (
    <div className="catalog__list">
      {productsAll.map((product) => (
        <ProductCard
          key={product.id}
          cardClass="catalog"
          {...product}
          onAddFavorite={() => addFavorite(product.id)}
          onAddCart={() => addCart(product.id)}
        />
      ))}
    </div>
  );
}

export default CatalogList;
