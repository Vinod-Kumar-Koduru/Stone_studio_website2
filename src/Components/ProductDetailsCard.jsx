import React from "react";
import Navbar from "../Components/Navbar";
import ProductCardEach from "./ProductCardEach.jsx";
import mockData from "../mockdata.js";
const ElevationDataIntial = mockData.idolsData;
const ProductDetailsCard = (props) => {
  const { products } = props;
  //console.log(products);
  return (
    <div>
      <Navbar />

      {/* HERO */}
      {/* GRID */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ElevationDataIntial.map((design) => (
              <ProductCardEach key={design.id} design={design} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetailsCard;
