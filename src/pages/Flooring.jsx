import React from "react";
import { useParams } from "react-router-dom";
import mockData from "../mockdata.js";

const humanize = (slug = "") =>
  slug
    .replace(/-/g, " ")
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const Flooring = () => {
  const { category } = useParams();
  const title = category ? humanize(category) : "Flooring";

  const flooringProduct = mockData.Products.find(
    (p) => p.title.toLowerCase() === "flooring"
  );

  return (
    <div className="min-h-screen w-full bg-black text-foreground p-6">
      <h1 className="text-3xl font-bold mb-4">{title}</h1>

      {!category && flooringProduct && (
        <p className="max-w-2xl">{flooringProduct.description}</p>
      )}

      {category && (
        <p className="max-w-2xl">
          Explore our {title} selection. Contact us for samples and pricing.
        </p>
      )}
    </div>
  );
};

export default Flooring;
