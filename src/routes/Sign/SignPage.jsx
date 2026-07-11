import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./sign.scss";
import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";
import Form from "../../components/features/Form/Form";
import Input from "../../components/UI/Input/Input";

import FormImage from "@IMG/formImage.png";

export default function SignPage() {
  const initialUser = {
    userLogin: "",
    userFirstName: "",
    userLastName: "",
    userEmail: "",
    userAddress: "",
    userPassword: "",
  };
  const [signForm, setSignForm] = useState(initialUser);
  const [signError, setSignError] = useState({ status: false, message: "" });
  const navigate = useNavigate();

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleFormOnChange = (e) => {
    const { name, value } = e.target;
    setSignForm((prevData) => ({ ...prevData, [name]: value }));
  };

  const validateSignForm = ({ userFirstName, userEmail, userPassword }) => {
    if (!userFirstName || !userEmail || !userPassword) {
      return "The fields are not filled in";
    }

    if (!emailRegex.test(userEmail.trim())) {
      return "Email is not valid";
    }

    if (userPassword.length < 6) {
      return "The password must contain at least 6 characters";
    }

    return "";
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const errorMessage = validateSignForm(signForm);

    if (errorMessage) {
      setSignError({
        status: true,
        message: errorMessage,
      });
      return;
    }

    setSignError({
      status: false,
      message: "",
    });

    localStorage.setItem("user", JSON.stringify(signForm));
    navigate("/login");
  };
  return (
    <>
      <Header />
      <section className="sign">
        <div className="sign__container">
          <div className="sign__content">
            <img className="sign__image" src={FormImage} alt="Изображение" />
            <Form
              formClass="sign"
              formTitle="Create an account"
              formInfo="Enter your details below"
              formButtonText="Create Account"
              isFirst={true}
              onSubmit={handleFormSubmit}
              isError={signError.status}
              errorMessage={signError.message}
            >
              <div className="sign__form-group">
                <Input
                  inputClass="sign"
                  inputType="text"
                  inputName="userFirstName"
                  inputPlaceholder="Name"
                  inputValue={signForm.userName}
                  inputOnChange={handleFormOnChange}
                />
              </div>
              <div className="sign__form-group">
                <Input
                  inputClass="sign"
                  inputType="email"
                  inputName="userEmail"
                  inputPlaceholder="Email"
                  inputValue={signForm.userEmail}
                  inputOnChange={handleFormOnChange}
                />
              </div>
              <div className="sign__form-group">
                <Input
                  inputClass="sign"
                  inputType="password"
                  inputName="userPassword"
                  inputPlaceholder="Password"
                  inputValue={signForm.userPassword}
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
