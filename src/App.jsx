import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ElevationsList from "./pages/ElevationStone.jsx";
import Contact from "./pages/Contact.jsx";
import AboutUs from "./pages/AboutUs.jsx";
function App() {
  return (
    <div className="min-h-screen w-full bg-black">
      <Routes>
        <Route path="/" element={<Home />} />
        {/*
        <Route path="/products/:category" element={<ProductListPage />} />
        <Route path="/flooring/:category" element={<FlooringListPage />} />*/}
        <Route path="/elevation-stones" element={<ElevationsList />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
    </div>
  );
}

export default App;
