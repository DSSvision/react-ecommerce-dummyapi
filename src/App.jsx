// import { useState } from "react";
// import "./App.css";
// import Header from "./components/Header";
// import ProductsCard from "./components/ProductCard";

// function App() {
//   // function handleClick() {
//   //   setCount(count + 1);
//   // }

//   return (
//     <div>
//       <Header />
//       <ProductsCard />
//     </div>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import Products from "./pages/Products";
import BuyNow from "./pages/Products";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/buy" element={<BuyNow />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
