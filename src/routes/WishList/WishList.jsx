import { useProduct } from "../../hooks/useProduct";
import { ProductProvider } from "../../context/ProductContext";
import "./wishList.scss";
import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";
import ProductCard from "../../components/common/ProductCard/ProductCard";

import { products } from "../../data/data";

export default function WishList() {
  const { favorite, wishCount, deleteFavorite } = useProduct();
  const productsAll = products.today.concat(products.selling, products.all);

  const wishProducts = productsAll.filter((item) => favorite.includes(item.id));

  return (
    <ProductProvider>
      <Header />
      <section className="wishlist">
        <div className="wishlist__container">
          {wishCount > 0 ? (
            <>
              <h2 className="wishlist__title">
                Wishlist <span className="wishlist__count">({wishCount})</span>
              </h2>
              <div className="wishlist__cards">
                {wishProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    cardClass="wishlist"
                    {...product}
                    isWish={true}
                    onDeleteFavorite={() => deleteFavorite(product.id)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="wishlist__empty">
              <h3 className="wishlist__empty-title">
                Your list of favorite products is empty
              </h3>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </ProductProvider>
  );
}
