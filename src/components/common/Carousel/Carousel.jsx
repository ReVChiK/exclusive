import "./carousel.scss";
import CarouselItem from "../CarouselItem/CarouselItem";
import CarouselDot from "../CarouselDot/CarouselDot";
import { carouselData } from "../../../data/data";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

function Carousel() {
  const [step, setStep] = useState(0);
  const [carouselContentWidth, setCarouselContentWidth] = useState(0);
  const carouselContentRef = useRef(null);
  const carouselLength = carouselData.length;

  const handleDotClick = (id) => {
    setStep(id);
  };

  useLayoutEffect(() => {
    if (carouselContentRef.current) {
      const rect = carouselContentRef.current.getBoundingClientRect();
      setCarouselContentWidth(Math.floor(rect.width));
    }
  }, [carouselContentRef]);

  useEffect(() => {
    let carouselInterval = setInterval(() => {
      if (step < carouselLength - 1) {
        setStep((prev) => prev + 1);
      } else {
        setStep(0);
      }
    }, 5000);

    return () => clearInterval(carouselInterval);
  }, [step]);

  return (
    <div className="advertisement__carousel">
      <div
        className="advertisement__carousel-content"
        ref={carouselContentRef}
        style={{ transform: `translate(-${carouselContentWidth * step}px)` }}
      >
        {carouselData.map((item) => (
          <CarouselItem key={item.id} {...item} />
        ))}
      </div>
      <div className="advertisement__dots">
        {carouselData.map((item) => (
          <CarouselDot
            key={item.id}
            isActive={step === item.id}
            onClick={() => handleDotClick(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;
