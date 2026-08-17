import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./assets/components/Header";
import Home from "./pages/Home";
import Cart from "./pages/Cart";

function App() {

  const [cart, setCart] = useState([]);

  const addToCart = async (product) => {
    try {
      const response = await fetch("https://demoecommerce1-server.onrender.com/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...product,
          quantity: 1
        })
      });

      const data = await response.json();

      console.log("Product added:", data);

    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <>
    <Header/>
      <Routes>

        <Route
          path="/"
          element={<Home addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

      </Routes>
    </>
  );
}

export default App;