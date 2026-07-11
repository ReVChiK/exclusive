import "./notfound.scss";

import { Link } from "react-router-dom";
import Footer from "../../components/UI/Footer/Footer";
import Header from "../../components/UI/Header/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <section className="error">
        <div className="error__container">
          <h2 className="error__title">404 Not Found</h2>
          <p className="error__description">
            Your visited page not found. You may go home page.
          </p>
          <Link to="/" className="error__link">
            Back to home page
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
