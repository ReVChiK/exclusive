import Header from "../../components/UI/Header/Header";
import Advertisement from "../../components/common/Advertisement/Advertisement";
import Today from "../../components/common/Today/Today";
import Categories from "../../components/common/Categories/Categories";
import Selling from "../../components/common/Selling/Selling";
import Offer from "../../components/common/Offer/Offer";
import OurProducts from "../../components/common/OurProducts/OurProducts";
import Services from "../../components/common/Services/Services";
import Footer from "../../components/UI/Footer/Footer";

export default function Main() {
  return (
    <>
      <Header />
      <Advertisement />
      <Today />
      <Categories />
      <Selling />
      <Offer />
      <OurProducts />
      <Services />
      <Footer />
    </>
  );
}
