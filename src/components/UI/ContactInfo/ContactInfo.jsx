function ContactInfo({ contactIconClass, contactTitle, children }) {
  return (
    <article className="contact__item">
      <div className="contact__item-head">
        <div className="contact__item-icon">
          <i className={contactIconClass}></i>
        </div>
        <h2 className="contact__item-title">{contactTitle}</h2>
      </div>
      {children}
    </article>
  );
}

export default ContactInfo;
