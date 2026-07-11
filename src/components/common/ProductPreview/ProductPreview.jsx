function ProductPreview({ productImage, children }) {
  return (
    <div className="product__preview">
      {children}
      <div className="product__preview-main">
        <img
          className="product__preview-image"
          src={productImage}
          alt="Изображение"
        />
      </div>
    </div>
  );
}

export default ProductPreview;
