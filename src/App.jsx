import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./assets/components/Header";
import Home from "./pages/Home";
import Cart from "./pages/Cart";

function App() {

  const API_URL = "https://demoecommerce1-server.onrender.com";

  const addToCart = async (product) => {
    try {
      // Get current cart
      const response = await fetch(`${API_URL}/cart`);
      const cart = await response.json();

      // Check if product already exists
      const existingProduct = cart.find(
        (item) => item.productId === product.id
      );

      if (existingProduct) {
        // Product already exists → increase quantity
        await fetch(`${API_URL}/cart/${existingProduct.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            quantity: existingProduct.quantity + 1,
          }),
        });

        console.log("Quantity increased");
        return;
      }

      // Product doesn't exist → add new product
      const newProduct = {
        productId: product.id,
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
        rating: product.rating,
        quantity: 1,
      };

      const addResponse = await fetch(`${API_URL}/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (!addResponse.ok) {
        const errorText = await addResponse.text();
        throw new Error(errorText);
      }

      const data = await addResponse.json();

      console.log("Product added:", data);

    } catch (error) {
      console.log("Add to cart error:", error);
    }
  };

  return (
    <>
      <Header />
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