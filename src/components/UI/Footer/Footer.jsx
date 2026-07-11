import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import "./footer.scss";

import Logo from "../Logo/Logo";
import EmailIcon from "@IMG/footer_email_icon.svg";
import CopyrightIcon from "@IMG/footer_copyright.svg";
import FooterList from "./FooterList/FooterList";
import FooterItem from "./FooterItem/FooterItem";

function Footer() {
  const [email, setEmail] = useState("");
  const [year, setYear] = useState(new Date());

  const { isAuth } = useContext(AuthContext);

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__item">
            <Logo className="footer" color="#FAFAFA" name="Exclusive" />
            <div className="footer__text">Get 10% off your first order</div>
            <div className="footer__email">
              <input
                className="footer__input"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={handleEmailChange}
              />
              <img
                className="footer__input-icon"
                src={EmailIcon}
                alt="Иконка"
              />
            </div>
          </div>
          <div className="footer__item">
            <h2 className="footer__item-title">Support</h2>
            <FooterList>
              <FooterItem>
                111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
              </FooterItem>
              <FooterItem>exclusive@gmail.com</FooterItem>
              <FooterItem>+88015-88888-9999</FooterItem>
            </FooterList>
          </div>
          <div className="footer__item">
            <h2 className="footer__item-title">Account</h2>
            <FooterList>
              {isAuth ? (
                <FooterItem>
                  <Link to="/profile" className="footer__list-link">
                    My Account
                  </Link>
                </FooterItem>
              ) : (
                <FooterItem>
                  <Link to="/sign" className="footer__list-link">
                    Login / Register
                  </Link>
                </FooterItem>
              )}

              <FooterItem>
                <Link to="/cart" className="footer__list-link">
                  Cart
                </Link>
              </FooterItem>
              <FooterItem>
                <Link to="/wishlist" className="footer__list-link">
                  Wishlist
                </Link>
              </FooterItem>
              <FooterItem>
                <Link to="/shop" className="footer__list-link">
                  Shop
                </Link>
              </FooterItem>
            </FooterList>
          </div>
          <div className="footer__item">
            <h2 className="footer__item-title">Quick Link</h2>
            <FooterList>
              <FooterItem>
                <Link to="/" className="footer__list-link">
                  Privacy Policy
                </Link>
              </FooterItem>
              <FooterItem>
                <Link to="/" className="footer__list-link">
                  Terms Of Use
                </Link>
              </FooterItem>
              <FooterItem>
                <Link to="/" className="footer__list-link">
                  FAQ
                </Link>
              </FooterItem>
              <FooterItem>
                <Link to="/contact" className="footer__list-link">
                  Contact
                </Link>
              </FooterItem>
            </FooterList>
          </div>
        </div>
        <div className="footer__bottom">
          <img className="footer__icon" src={CopyrightIcon} alt="Иконка" />
          <div className="footer__copyright">
            Copyright Rimel{" "}
            <span className="footer__copyright-year">{year.getFullYear()}</span>
            . All right reserved
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
