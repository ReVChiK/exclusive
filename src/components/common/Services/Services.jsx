import ServiceDelivery from "@IMG/service-delivery.svg";
import ServiceCustomers from "@IMG/service-customer.svg";
import ServiceShield from "@IMG/service-shield.svg";

import "./services.scss";
import ServiceItem from "../ServiceItem/ServiceItem";

function Services() {
  const services = [
    {
      id: 0,
      serviceIcon: ServiceDelivery,
      serviceTitle: "FREE AND FAST DELIVERY",
      serviceText: "Free delivery for all orders over $140",
    },
    {
      id: 1,
      serviceIcon: ServiceCustomers,
      serviceTitle: "24/7 CUSTOMER SERVICE",
      serviceText: "Friendly 24/7 customer support",
    },
    {
      id: 2,
      serviceIcon: ServiceShield,
      serviceTitle: "MONEY BACK GUARANTEE",
      serviceText: "We reurn money within 30 days",
    },
  ];

  return (
    <section className="services">
      <div className="services__container">
        <div className="services__cards">
          {services.map((service) => (
            <ServiceItem key={service.id} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
