const ProductCardEach = ({ design }) => {
  return (
    <>
      <div className="group shadow-md hover:shadow-xl transition">
        <img
          src={design.image}
          alt={design.title}
          className="w-full h-120 object-cover group-hover:scale-105 transition duration-500"
        />
      </div>
    </>
  );
};

export default ProductCardEach;
