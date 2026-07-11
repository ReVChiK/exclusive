import { NavLink } from "react-router-dom";

function NavItem({ navName, navTo }) {
  return (
    <li className="nav__item">
      <NavLink
        to={navTo}
        className={({ isActive }) =>
          isActive ? "nav__link nav__link--active" : "nav__link"
        }
      >
        {navName}
      </NavLink>
    </li>
  );
}

export default NavItem;
