import "./advertisement.scss";
import Menu from "../../UI/Menu/Menu";
import Carousel from "../Carousel/Carousel";

function Advertisement() {
  return (
    <section className="advertisement">
      <div className="advertisement__container">
        <Menu />
        <Carousel />
      </div>
    </section>
  );
}

export default Advertisement;
