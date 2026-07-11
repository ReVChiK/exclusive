import { NavLink } from "react-router-dom";

function CategoriesItem({ categoryText, categoryIconClass }) {
  return (
    <NavLink to="/catalog" className="category">
      <i className={categoryIconClass}></i>
      <div className="category__text">{categoryText}</div>
    </NavLink>
  );
}

export default CategoriesItem;
