import { useEffect } from "react";
import "./notification.scss";

function Notification({
  type = "success",
  message,
  onClose,
  isNotify,
  setNotify,
  delay = 3000,
}) {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      onClose?.();
      setNotify(!isNotify);
    }, delay);

    return () => clearTimeout(timer);
  }, [message, delay, onClose]);
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
      className={`notification notification--${type}`}
    >
      <span className="notification__icon">
        {type === "success" ? "✓" : "!"}
      </span>
      <span className="notification__text">{message}</span>
    </div>
  );
}

export default Notification;
