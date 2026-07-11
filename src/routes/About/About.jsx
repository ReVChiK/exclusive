import "./about.scss";

import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";
import Services from "../../components/common/Services/Services";
import Member from "../../components/UI/Member/Member";

import AboutImage from "@IMG/about_image.png";
import Member_1 from "@IMG/member_1.png";
import Member_2 from "@IMG/member_2.png";
import Member_3 from "@IMG/member_3.png";

export default function About() {
  return (
    <>
      <Header />
      <section className="about">
        <div className="about__container">
          <div className="about__content">
            <div className="about__information">
              <h2 className="about__title">Our Story</h2>
              <p className="about__description">
                Launced in 2015, Exclusive is South Asia’s premier online
                shopping makterplace with an active presense in Bangladesh.
                Supported by wide range of tailored marketing, data and service
                solutions, Exclusive has 10,500 sallers and 300 brands and
                serves 3 millioons customers across the region.{" "}
              </p>
              <p className="about__description">
                Exclusive has more than 1 Million products to offer, growing at
                a very fast. Exclusive offers a diverse assotment in categories
                ranging from consumer.
              </p>
            </div>
            <img className="about__image" src={AboutImage} alt="Изображение" />
          </div>
        </div>
      </section>
      <section className="members">
        <div className="members__container">
          <div className="members__cards">
            <Member
              memberImage={Member_1}
              memberName="Tom Cruise"
              memberRole="Founder & Chairman"
            />
            <Member
              memberImage={Member_2}
              memberName="Emma Watson"
              memberRole="Managing Director"
            />
            <Member
              memberImage={Member_3}
              memberName="Will Smith"
              memberRole="Product Designer"
            />
          </div>
        </div>
      </section>
      <Services />
      <Footer />
    </>
  );
}
