import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import { useProduct } from "./../../../hooks/useProduct";

import "./header.scss";

import SearchIcon from "@IMG/search_icon.svg";
import WishListIcon from "@IMG/wishlist_icon.svg";
import CartIcon from "@IMG/cart_icon.svg";
import UserIcon from "@IMG/user_icon.svg";

import HeaderTop from "../Header_Top/HeaderTop";
import Logo from "../Logo/Logo";
import Nav from "..//Nav/Nav";
import Search from "../Search/Search";
import Notification from "../Notification/Notification";
import Button from "../Button/Button";

import { products } from "../../../data/data";

function Header() {
  // state
  const [search, setSearch] = useState("");
  const [isNotify, setIsNotify] = useState(false);
  const [notification, setNotification] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  // context
  const { isAuth } = useContext(AuthContext);

  const { wishCount, cartCount } = useProduct();

  // variables
  const productsAll = products.today.concat(products.selling, products.all);

  // handlers
  const handleSearch = () => {
    const query = search.trim().toLowerCase();

    if (!query) return;

    const matches = productsAll.filter(({ productName }) => {
      return productName.toLowerCase().includes(query);
    });

    setNotification(
      matches.length > 0
        ? "This product is available"
        : "This product is not available.",
    );

    setIsNotify(true);
  };

  const handleSearchKeyDown = (event) => {
    event.key === "Enter" ? handleSearch() : null;
  };

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
  };

  const handleMenu = () => {
    setIsMobile(!isMobile);
  };

  return (
    <header className="header">
      {isNotify && (
        <Notification
          type={notification.includes("not available") ? "error" : "success"}
          message={notification}
          onClose={() => setNotification("")}
          isNotify={isNotify}
          setNotify={setIsNotify}
          delay={3000}
        />
      )}
      <HeaderTop />
      <div className="header__container">
        <div className="header__main">
          <Logo className="header" color="#000000" name="Exclusive" />
          <Nav />
          <div className="header__aside">
            <Search
              onSearchChange={handleSearchChange}
              onSearchClick={handleSearch}
              onSearchKeyDown={handleSearchKeyDown}
              searchValue={search}
              searchIcon={SearchIcon}
            />
            <div className="header__wishlist header__aside-item">
              <Link to="/wishlist" className="header__wishlist-link">
                <img
                  className="header__wishlist-icon"
                  src={WishListIcon}
                  alt="Иконка"
                />
              </Link>
              {wishCount > 0 && (
                <div className="header__wishlist-count">{wishCount}</div>
              )}
            </div>
            <div className="header__cart header__aside-item">
              <Link to="/cart" className="header__cart-link">
                <img
                  className="header__cart-icon"
                  src={CartIcon}
                  alt="Иконка"
                />
              </Link>
              {cartCount > 0 && (
                <div className="header__cart-count">{cartCount}</div>
              )}
            </div>
            <div className="header__menu header__aside-item">
              <Button buttonClass="header__menu-button" onClick={handleMenu}>
                <i className="fa-solid fa-bars"></i>
              </Button>
            </div>
            {isAuth && (
              <div className="header__profile header__aside-item">
                <Link to="/profile" className="header__profile-link">
                  <img
                    className="header__profile-icon"
                    src={UserIcon}
                    alt="Иконка"
                  />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
