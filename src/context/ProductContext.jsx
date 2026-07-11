import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const getStored = (storedName) => {
    try {
      const stored = localStorage.getItem(storedName);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const [favorite, setFavorite] = useState(() => getStored("favorite"));
  const [cart, setCart] = useState(() => getStored("cart"));

  useEffect(() => {
    localStorage.setItem("favorite", JSON.stringify(favorite));
  }, [favorite]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addFavorite = (id) => {
    setFavorite((prev) => {
      if (prev.includes(id)) return prev;
      return [...prev, id];
    });
  };

  const addCart = (id) => {
    setCart((prev) => {
      if (prev.includes(id)) return prev;
      return [...prev, id];
    });
  };

  const deleteFavorite = (id) => {
    setFavorite((prev) => prev.filter((item) => item !== id));
  };

  const deleteCart = (id) => {
    setCart((prev) => prev.filter((item) => item !== id));
  };

  return (
    <ProductContext.Provider
      value={{
        favorite,
        cart,
        wishCount: favorite.length,
        cartCount: cart.length,
        addFavorite,
        addCart,
        deleteFavorite,
        deleteCart,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
