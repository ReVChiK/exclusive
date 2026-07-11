import Timer from "../../common/Timer/Timer";

import OfferImage from "@IMG/offer__image.png";

import "./offer.scss";
import Button from "../../UI/Button/Button";

function Offer() {
  return (
    <section className="offer">
      <div className="offer__container">
        <div className="offer__banner">
          <div className="offer__information">
            <div className="offer__categories">Categories</div>
            <h2 className="offer__title">Enhance Your Music Experience</h2>
            <Timer
              timerClass="offer__timer"
              timerDaysClass="offer__days"
              timerHoursClass="offer__hours"
              timerMinutesClass="offer__minutes"
              timerSecondsClass="offer__seconds"
              isDivider={false}
            />
            <Button
              buttonClass="offer__button"
              isSubmit={false}
              buttonText="Buy Now!"
            />
          </div>
          <div className="offer__image">
            <img
              className="offer__image-product"
              src={OfferImage}
              alt="Изображение"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Offer;
