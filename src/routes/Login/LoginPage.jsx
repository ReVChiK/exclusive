import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./login.scss";
import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";
import Form from "../../components/features/Form/Form";
import Input from "../../components/UI/Input/Input";

import FormImage from "@IMG/formImage.png";

export default function LoginPage() {
  const loggedUser = {
    email: "",
    password: "",
  };
  const [loginForm, setLoginForm] = useState(loggedUser);
  const [loginError, setLoginError] = useState({ status: false, message: "" });
  const navigate = useNavigate();
  const { isAuth, setIsAuth } = useContext(AuthContext);

  const handleFormOnChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prevData) => ({ ...prevData, [name]: value }));
  };

  const validateLoginForm = ({ email, password }) => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) return "User not found";

    try {
      const user = JSON.parse(storedUser);
      return email === user.userEmail && password === user.userPassword
        ? ""
        : "Email or password is incorrect";
    } catch {
      return "Stored user data is invalid";
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const errorMessage = validateLoginForm(loginForm);

    if (errorMessage) {
      setLoginError({
        status: true,
        message: errorMessage,
      });
      return;
    }

    setLoginError({
      status: false,
      message: "",
    });

    setIsAuth(!isAuth);
    navigate("/");
  };
  return (
    <>
      <Header />
      <section className="login">
        <div className="login__container">
          <div className="login__content">
            <img className="sign__image" src={FormImage} alt="Изображение" />
            <Form
              formClass="login"
              formTitle="Log in to Exclusive"
              formInfo="Enter your details below"
              formButtonText="Log In"
              isFirst={false}
              onSubmit={handleFormSubmit}
              isError={loginError.status}
              errorMessage={loginError.message}
            >
              <div className="login__form-group">
                <Input
                  inputClass="sign"
                  inputType="email"
                  inputName="email"
                  inputPlaceholder="Email"
                  inputValue={loginForm.email}
                  inputOnChange={handleFormOnChange}
                />
              </div>
              <div className="login__form-group">
                <Input
                  inputClass="sign"
                  inputType="password"
                  inputName="password"
                  inputPlaceholder="Password"
                  inputValue={loginForm.password}
                  inputOnChange={handleFormOnChange}
                />
              </div>
            </Form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
