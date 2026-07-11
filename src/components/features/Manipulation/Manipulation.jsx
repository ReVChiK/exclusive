import TodayButtonPrev from "@IMG/today_btn_prev.svg";
import TodayButtonNext from "@IMG/today_btn_next.svg";

function Manipulation(props) {
  const { onClickPrev, onClickNext, manipulationClass } = props;
  return (
    <div className={`${manipulationClass}__buttons`}>
      <button
        className={`${manipulationClass}__button ${manipulationClass}__button-prev`}
        onClick={onClickPrev}
      >
        <img
          className={`${manipulationClass}__button-image`}
          src={TodayButtonPrev}
          alt="Иконка"
        />
      </button>
      <button
        className={`${manipulationClass}__button ${manipulationClass}__button-next`}
        onClick={onClickNext}
      >
        <img
          className={`${manipulationClass}__button-image`}
          src={TodayButtonNext}
          alt="Иконка"
        />
      </button>
    </div>
  );
}

export default Manipulation;
