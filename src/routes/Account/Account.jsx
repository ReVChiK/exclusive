import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./account.scss";

import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";
import Button from "../../components/UI/Button/Button";
import AccountFormGroup from "../../components/UI/AccountFormGroup/AccountFormGroup";
import Input from "../../components/UI/Input/Input";
import AccountManager from "../../components/UI/AccountManager/AccountManager";
import AccountManagerLayout from "../../components/UI/AccountManager/AccountManagerLayout/AccountManagerLayout";

export default function Account() {
  const accountData = {
    userLogin: "",
    userFirstName: "",
    userLastName: "",
    userEmail: "",
    userAddress: "",
    userPassword: "",
    userNewPassword: "",
    userConfirmPassword: "",
  };
  const getStoredUser = () => {
    try {
      const stored = localStorage.getItem("user");
      if (!stored) return accountData;
      return { ...accountData, ...JSON.parse(stored) };
    } catch {
      return { ...accountData };
    }
  };
  const [user, setUser] = useState(getStoredUser);
  const [account, setAccount] = useState(user);
  const [isActive, setIsActive] = useState("profile");
  const [accountError, setAccountError] = useState({
    status: false,
    message: "",
  });
  const { isAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const errorMessage = validateAccountForm(account);

    if (errorMessage) {
      setAccountError({
        status: true,
        message: errorMessage,
      });
      return;
    }

    setAccountError({ status: false, message: "" });

    localStorage.setItem("user", JSON.stringify(user));
  };

  const validateAccountForm = (account) => {
    const { userPassword, userNewPassword, userConfirmPassword } = account;

    if (!userPassword && !userNewPassword && !userConfirmPassword) return "";

    if (userPassword && userPassword !== user.userPassword) {
      return "Incorrectly typed password";
    }

    if (userNewPassword || userConfirmPassword) {
      if (!userNewPassword || !userConfirmPassword) {
        return "Enter new password and confirm password";
      }

      if (userNewPassword !== userConfirmPassword) {
        return "Passwords don't match";
      }
    }

    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAccount((prevData) => ({ ...prevData, [name]: value }));
    setUser((prevData) => ({ ...prevData, [name]: value }));
  };

  useEffect(() => {
    if (!isAuth) {
      navigate("/", { replace: true });
    }
  }, [isAuth, navigate]);

  return (
    <>
      <Header />
      <section className="account">
        <div className="account__container">
          <div className="account__content">
            <AccountManager>
              <AccountManagerLayout managerTitle="Manage My Account">
                <Button
                  buttonClass={
                    isActive === "profile"
                      ? "account__manager-button account__manager-button--active"
                      : "account__manager-button"
                  }
                  buttonText="My Profile"
                  onClick={() => setIsActive("profile")}
                />
                <Button
                  buttonClass={
                    isActive === "address"
                      ? "account__manager-button account__manager-button--active"
                      : "account__manager-button"
                  }
                  buttonText="Address Book"
                  onClick={() => setIsActive("address")}
                />
                <Button
                  buttonClass={
                    isActive === "payment"
                      ? "account__manager-button account__manager-button--active"
                      : "account__manager-button"
                  }
                  buttonText="My Payment Options"
                  onClick={() => setIsActive("payment")}
                />
              </AccountManagerLayout>
              <AccountManagerLayout managerTitle="My Orders">
                <Button
                  buttonClass={
                    isActive === "returns"
                      ? "account__manager-button account__manager-button--active"
                      : "account__manager-button"
                  }
                  buttonText="My Returns"
                  onClick={() => setIsActive("returns")}
                />
                <Button
                  buttonClass={
                    isActive === "cancels"
                      ? "account__manager-button account__manager-button--active"
                      : "account__manager-button"
                  }
                  buttonText="My Cancellations"
                  onClick={() => setIsActive("cancels")}
                />
              </AccountManagerLayout>
              <AccountManagerLayout managerTitle="My WishList"></AccountManagerLayout>
            </AccountManager>
            <form className="account__form" action="" onSubmit={handleSubmit}>
              <h3 className="account__form-title">Edit Your Profile</h3>
              <div className="account__form-content">
                <AccountFormGroup
                  labelText="First Name"
                  labelFor="userFirstName"
                >
                  <Input
                    inputClass="account"
                    inputType="text"
                    inputName="userFirstName"
                    inputPlaceholder={user.userFirstName}
                    inputValue={user.userFirstName}
                    inputOnChange={handleChange}
                  />
                </AccountFormGroup>
                <AccountFormGroup labelText="Last Name" labelFor="userLastName">
                  <Input
                    inputClass="account"
                    inputType="text"
                    inputName="userLastName"
                    inputPlaceholder={user.userLastName}
                    inputValue={user.userLastName}
                    inputOnChange={handleChange}
                  />
                </AccountFormGroup>
                <AccountFormGroup labelText="Email" labelFor="userEmail">
                  <Input
                    inputClass="account"
                    inputType="email"
                    inputName="userEmail"
                    inputPlaceholder={user.userEmail}
                    inputValue={user.userEmail}
                    inputOnChange={handleChange}
                  />
                </AccountFormGroup>
                <AccountFormGroup labelText="Address" labelFor="userAddress">
                  <Input
                    inputClass="account"
                    inputType="text"
                    inputName="userAddress"
                    inputPlaceholder={user.userAddress}
                    inputValue={user.userAddress}
                    inputOnChange={handleChange}
                  />
                </AccountFormGroup>
              </div>
              <AccountFormGroup
                labelText="Password Changes"
                labelFor="userPassword"
              >
                <Input
                  inputClass="account"
                  inputType="password"
                  inputName="userPassword"
                  inputPlaceholder="Current Password"
                  inputValue={account.userPassword}
                  inputOnChange={handleChange}
                  style={{ marginBottom: "16px" }}
                />
                <Input
                  inputClass="account"
                  inputType="password"
                  inputName="userNewPassword"
                  inputPlaceholder="New Password"
                  inputValue={account.userNewPassword}
                  inputOnChange={handleChange}
                  style={{ marginBottom: "16px" }}
                />
                <Input
                  inputClass="account"
                  inputType="password"
                  inputName="userConfirmPassword"
                  inputPlaceholder="Confirm New Password"
                  inputValue={account.userConfirmPassword}
                  inputOnChange={handleChange}
                />
              </AccountFormGroup>
              <div className="account__form-foot">
                {accountError.status && (
                  <span className="account__form-error">
                    {accountError.message}
                  </span>
                )}
                <Button
                  buttonClass="account"
                  buttonText="Save Change"
                  buttonType="submit"
                  isSubmit={true}
                />
              </div>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
