import { useState } from "react";
import "./contact.scss";
import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";
import Input from "../../components/UI/Input/Input";
import ContactInfo from "../../components/UI/ContactInfo/ContactInfo";
import ContactText from "../../components/UI/ContactText/ContactText";
import Button from "../../components/UI/Button/Button";

export default function Contact() {
  const [contactForm, setContactForm] = useState({
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    contactMessage: "",
  });
  const handleFormOnChange = () => {};
  return (
    <>
      <Header />
      <section className="contact">
        <div className="contact__container">
          <div className="contact__content">
            <div className="contact__information">
              <ContactInfo
                contactIconClass="fa-solid fa-phone"
                contactTitle="Call To Us"
              >
                <ContactText text="We are available 24/7, 7 days a week." />
                <ContactText text="Phone: +8801611112222" />
              </ContactInfo>
              <ContactInfo
                contactIconClass="fa-solid fa-envelope"
                contactTitle="Write To US"
              >
                <ContactText text="Fill out our form and we will contact you within 24 hours." />
                <ContactText text="Emails: customer@exclusive.com" />
                <ContactText text="Emails: support@exclusive.com" />
              </ContactInfo>
            </div>
            <form className="contact__form" action="">
              <div className="contact__form-layout">
                <div className="contact__form-group">
                  <Input
                    inputClass="contact"
                    inputType="text"
                    inputPlaceholder="Your Name *"
                    inputValue={contactForm.contactName}
                    inputOnChange={handleFormOnChange}
                  />
                </div>
                <div className="contact__form-group">
                  <Input
                    inputClass="contact"
                    inputType="email"
                    inputPlaceholder="Your Email *"
                    inputValue={contactForm.contactEmail}
                    inputOnChange={handleFormOnChange}
                  />
                </div>
                <div className="contact__form-group">
                  <Input
                    inputClass="contact"
                    inputType="tel"
                    inputPlaceholder="Your Phone *"
                    inputValue={contactForm.contactPhone}
                    inputOnChange={handleFormOnChange}
                  />
                </div>
              </div>
              <textarea
                className="contact__form-textarea"
                placeholder="Your Message"
                value={contactForm.contactMessage}
                onChange={handleFormOnChange}
              ></textarea>
              <Button
                buttonClass="contact"
                buttonType="submit"
                buttonText="SendMessage"
                isSubmit={true}
              />
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
