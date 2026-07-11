function ProductGalleryItem({ productGalleryImage }) {
  return (
    <div className="product__gallery-item">
      <img
        className="product__gallery-image"
        src={productGalleryImage}
        alt="Изображение"
      />
    </div>
  );
}

export default ProductGalleryItem;
