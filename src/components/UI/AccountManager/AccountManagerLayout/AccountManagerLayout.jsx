function AccountManagerLayout({ managerTitle, children }) {
  return (
    <>
      <h2 className="account__manager-title">{managerTitle}</h2>
      <div className="account__manager-item">{children}</div>
    </>
  );
}

export default AccountManagerLayout;
