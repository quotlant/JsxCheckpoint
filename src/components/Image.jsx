import React from "react";
import product from "../product";

const ProductImage = () => {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="img-fluid rounded mb-3"
      style={{ maxHeight: "200px", width: "100%", objectFit: "cover" }}
    />
  );
};

export default ProductImage;
