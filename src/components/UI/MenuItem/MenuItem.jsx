import { NavLink } from "react-router-dom";

function MenuItem(props) {
  const { linkText } = props;
  return (
    <li className="advertisement__menu-item">
      <NavLink className="advertisement__menu-link" to="/catalog">
        {linkText}
      </NavLink>
    </li>
  );
}

export default MenuItem;
