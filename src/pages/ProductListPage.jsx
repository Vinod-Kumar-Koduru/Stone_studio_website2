import React from "react";
import { useParams } from "react-router-dom";
import mockData from "../mockdata.js";
import slugify from "../utils/slugify";
import ProductDetailsCard from "../Components/ProductDetailsCard.jsx";

const ProductListPage = () => {
  const { category } = useParams();
  console.log(category);
  const allProducts = mockData?.Products ?? [];

  const filteredProducts = category
    ? allProducts.filter((p) => slugify(p.title) === category)
    : allProducts;

  const displayName = category
    ? allProducts.find((p) => slugify(p.title) === category)?.title || category
    : "";
  const displayImgUrl = category
    ? allProducts.find((p) => slugify(p.title) === category)?.imageUrl || ""
    : "";
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <section className="relative h-[40vh] lg:h-screen bg-black">
        <div
          className={`absolute inset-0 bg-[url('${displayImgUrl}')] bg-cover bg-center`}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3">
              {displayName}
            </h1>
            <p className="text-gray-200 max-w-xl">
              Discover premium elevation stone designs crafted for modern and
              timeless architecture.
            </p>
          </div>
        </div>
      </section>
      <ProductDetailsCard products={filteredProducts} />
    </div>
  );
};

export default ProductListPage;
