import { useContext } from "react";
import NavItem from "../NavItem/NavItem";
import { AuthContext } from "../../../context/AuthContext";

function Nav() {
  const { isAuth } = useContext(AuthContext);
  return (
    <nav className="nav">
      <ul className="nav__list">
        {isAuth ? (
          <>
            <NavItem navName="Home" navTo="/" />
            <NavItem navName="Contact" navTo="/contact" />
            <NavItem navName="About" navTo="/about" />
          </>
        ) : (
          <>
            <NavItem navName="Home" navTo="/" />
            <NavItem navName="Contact" navTo="/contact" />
            <NavItem navName="About" navTo="/about" />
            <NavItem navName="Sign In" navTo="/sign" />
          </>
        )}
      </ul>
    </nav>
  );
}

export default Nav;
