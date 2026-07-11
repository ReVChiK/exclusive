function Button({
  buttonClass,
  buttonType = "button",
  buttonText,
  isSubmit,
  children,
  onClick,
}) {
  return (
    <button
      className={isSubmit ? `${buttonClass}__form-submit` : `${buttonClass}`}
      type={buttonType}
      onClick={onClick}
    >
      {buttonText}
      {children}
    </button>
  );
}

export default Button;
