function TimerItem(props) {
  const { timerItemClass, timerText, timerCurrent } = props;
  return (
    <div className={`${timerItemClass} timer-item`}>
      <div className="timer-text">{timerText}</div>
      <div className="timer-current">{timerCurrent}</div>
    </div>
  );
}

export default TimerItem;
