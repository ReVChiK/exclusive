function ServiceItem({ serviceIcon, serviceTitle, serviceText }) {
  return (
    <article className="service__card">
      <div className="service__card-layout">
        <img className="service__card-image" src={serviceIcon} alt="Сервис" />
      </div>
      <h2 className="service__card-title">{serviceTitle}</h2>
      <div className="service__card-text">{serviceText}</div>
    </article>
  );
}

export default ServiceItem;
