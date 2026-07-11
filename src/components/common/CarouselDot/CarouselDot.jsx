function CarouselDot(props) {
  const { onClick, isActive } = props;
  return (
    <div
      className={
        isActive
          ? "advertisement__dot advertisement__dot--active"
          : "advertisement__dot"
      }
      onClick={onClick}
    ></div>
  );
}

export default CarouselDot;
