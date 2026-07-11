function Input({
  inputClass,
  inputType,
  inputName,
  inputPlaceholder,
  inputValue,
  inputOnChange,
  style,
}) {
  return (
    <input
      style={style}
      className={`${inputClass}__form-input`}
      name={inputName}
      type={inputType}
      placeholder={inputPlaceholder}
      value={inputValue}
      onChange={inputOnChange}
    />
  );
}

export default Input;
