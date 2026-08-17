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

    if (!response.ok) {
      throw new Error(`GET cart failed: ${response.status}`);
    }

    const cart = await response.json();

    // Check whether product already exists
    const existingProduct = cart.find(
      (item) => item.productId === product.id
    );

    if (existingProduct) {
      // Increase quantity
      const updateResponse = await fetch(
        `${API_URL}/cart/${existingProduct.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            quantity: existingProduct.quantity + 1,
          }),
        }
      );

      if (!updateResponse.ok) {
        throw new Error(
          `PATCH failed: ${updateResponse.status}`
        );
      }

      console.log("Quantity increased");
      return;
    }

    // Add new product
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

      console.log("Server error:", errorText);

      throw new Error(
        `POST failed: ${addResponse.status}`
      );
    }

    const data = await addResponse.json();

    console.log("Product added:", data);

  } catch (error) {
    console.error("Add to cart error:", error);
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