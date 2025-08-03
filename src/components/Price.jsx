import React from "react";
import product from "../product";

const ProductPrice = () => {
  return <h4 className="text-success">{product.price.toFixed(2)}</h4>;
};

export default ProductPrice;
