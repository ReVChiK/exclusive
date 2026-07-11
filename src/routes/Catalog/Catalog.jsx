import { Outlet } from "react-router-dom";
import "./catalog.scss";

import Chapter from "../../components/UI/Chapter/Chapter";
import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";

export default function Catalog() {
  return (
    <>
      <Header />
      <section className="catalog">
        <div className="catalog__container">
          <Chapter name="Catalog" />
          <Outlet />
        </div>
      </section>
      <Footer />
    </>
  );
}
