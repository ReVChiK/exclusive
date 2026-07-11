function AccountFormGroup({ labelText, labelFor, children }) {
  return (
    <div className="account__form-group">
      <label className="account__form-label" htmlFor={labelFor}>
        {labelText}
      </label>
      {children}
    </div>
  );
}

export default AccountFormGroup;
