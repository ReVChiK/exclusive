import { useEffect, useState } from "react";
import "./timer.scss";
import TimerItem from "../TimerItem/TimerItem";

function Timer(props) {
  const {
    timerClass,
    timerDaysClass,
    timerHoursClass,
    timerMinutesClass,
    timerSecondsClass,
    isDivider,
  } = props;
  const [timer, setTimer] = useState({
    days: 7,
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    let timerId = setInterval(() => {
      setTimer((prev) => {
        if (
          prev.days === 0 &&
          prev.hours === 0 &&
          prev.minutes === 0 &&
          prev.seconds === 0
        ) {
          clearInterval(timerId);
          return prev;
        }

        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };

        if (prev.minutes > 0) {
          return {
            ...prev,
            minutes: prev.minutes - 1,
            seconds: 59,
          };
        }

        if (prev.hours > 0) {
          return {
            ...prev,
            hours: prev.hours - 1,
            minutes: 59,
            seconds: 59,
          };
        }

        if (prev.days > 0) {
          return {
            ...prev,
            days: prev.days - 1,
            hours: 23,
            minutes: 59,
            seconds: 59,
          };
        }

        return prev;
      });
    }, 1000);
    return () => {
      clearInterval(timerId);
    };
  }, []);

  function Timer_Valid(n) {
    return n < 10 ? "0" + n : n;
  }

  return (
    <div className={`${timerClass}`}>
      <TimerItem
        timerItemClass={timerDaysClass}
        timerText="Days"
        timerCurrent={Timer_Valid(timer.days)}
      />
      {isDivider && <div className={`${timerClass}-divider`}></div>}
      <TimerItem
        timerItemClass={timerHoursClass}
        timerText="Hours"
        timerCurrent={Timer_Valid(timer.hours)}
      />
      {isDivider && <div className={`${timerClass}-divider`}></div>}
      <TimerItem
        timerItemClass={timerMinutesClass}
        timerText="Minutes"
        timerCurrent={Timer_Valid(timer.minutes)}
      />
      {isDivider && <div className={`${timerClass}-divider`}></div>}
      <TimerItem
        timerItemClass={timerSecondsClass}
        timerText="Seconds"
        timerCurrent={Timer_Valid(timer.seconds)}
      />
    </div>
  );
}

export default Timer;
