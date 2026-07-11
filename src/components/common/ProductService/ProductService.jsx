import { Link } from "react-router-dom";

function ProductService({
  prServiceDetailImage,
  prServiceTitle,
  prServiceText,
  prServiceLinkText,
}) {
  return (
    <div className="product__service">
      <img
        className="product__service-icon"
        src={prServiceDetailImage}
        alt="Иконка"
      />
      <div className="product__service-content">
        <h3 className="product__service-title">{prServiceTitle}</h3>
        {prServiceText ? (
          <>
            <span className="product__service-text">{prServiceText}</span>
            <Link to="/" className="product__service-link">
              {prServiceLinkText}
            </Link>
          </>
        ) : (
          <Link to="/" className="product__service-link">
            {prServiceLinkText}
          </Link>
        )}
      </div>
    </div>
  );
}

export default ProductService;
