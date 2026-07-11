import Chapter from "../../UI/Chapter/Chapter";
import Manipulation from "../../features/Manipulation/Manipulation";
import CategoriesItem from "../CategoriesItem/CategoriesItem";

import { categories } from "../../../data/data";

import "./categories.scss";

function Categories() {
  return (
    <section className="categories">
      <div className="categories__container">
        <Chapter name="Categories" />
        <div className="categories__head">
          <h2 className="categories__title">Flash Sales</h2>
          <Manipulation
            onClickPrev={() => null}
            onClickNext={() => null}
            manipulationClass="categories"
          />
        </div>
        <div className="categories__items">
          {categories.map((category) => (
            <CategoriesItem key={category.id} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
