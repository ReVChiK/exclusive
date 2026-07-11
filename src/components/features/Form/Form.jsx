import { Link } from "react-router-dom";
import Button from "../../UI/Button/Button";

function Form({
  formClass,
  formTitle,
  formInfo,
  formButtonText,
  onSubmit,
  isError,
  errorMessage,
  isFirst,
  children,
}) {
  const ConditionTrue = (
    <>
      <Button
        buttonClass={formClass}
        buttonText={formButtonText}
        buttonType="submit"
        isSubmit={true}
      />
      <p className={`${formClass}__form-footnote`}>
        Already have account?{" "}
        <Link to="/login" className={`${formClass}__form-link`}>
          Log In
        </Link>
      </p>
    </>
  );
  const ConditionFalse = (
    <div className={`${formClass}__form-content`}>
      <Button
        buttonClass={formClass}
        buttonText={formButtonText}
        buttonType="submit"
        isSubmit={true}
      />
      <Link
        to="/foget"
        className={`${formClass}__form-link ${formClass}__form-link--reset`}
      >
        Forget Password?
      </Link>
    </div>
  );
  const FormCondition = isFirst ? ConditionTrue : ConditionFalse;
  return (
    <form className={`${formClass}__form`} action="" onSubmit={onSubmit}>
      <h2 className={`${formClass}__form-title`}>{formTitle}</h2>
      <div className={`${formClass}__form-info`}>{formInfo}</div>
      {children}
      {isError && (
        <div className={`${formClass}__form-error`}>{errorMessage}</div>
      )}
      {FormCondition}
    </form>
  );
}

export default Form;
