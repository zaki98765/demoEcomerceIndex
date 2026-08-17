import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

function Cart() {
  const [cart, setCart] = useState([]);
const API_URL = "https://demoecommerce1-server.onrender.com";

const fetchCart = async () => {
  try {
    const response = await fetch(`${API_URL}/cart`);

    console.log("Status:", response.status);

    const text = await response.text();

    console.log("Server response:", text);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = JSON.parse(text);

    setCart(data);
  } catch (error) {
    console.log("Fetch cart error:", error);
  }
};

  useEffect(() => {
    fetchCart();
  }, []);

  // Increase quantity
  const increaseQuantity = async (product) => {
    try {
      await fetch(`${API_URL}/cart/${product.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quantity: product.quantity + 1,
        }),
      });

      fetchCart();
    } catch (error) {
      console.log("Increase error:", error);
    }
  };

  // Decrease quantity
  const decreaseQuantity = async (product) => {
    if (product.quantity === 1) {
      deleteProduct(product.id);
      return;
    }

    try {
      await fetch(`${API_URL}/cart/${product.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quantity: product.quantity - 1,
        }),
      });

      fetchCart();
    } catch (error) {
      console.log("Decrease error:", error);
    }
  };

  // Delete product
  const deleteProduct = async (id) => {
    try {
      await fetch(`${API_URL}/cart/${id}`, {
        method: "DELETE",
      });

      fetchCart();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  // Grand total
  const grandTotal = cart.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  );

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        SHOPPING CART
      </h2>

      {cart.length === 0 ? (
        <h4 className="text-center">
          Your cart is empty
        </h4>
      ) : (
        <Table striped bordered hover responsive>

          <thead>
            <tr>
              <th>S.No</th>
              <th>Image</th>
              <th>Name</th>
              <th>Amount</th>
              <th>Quantity</th>
              <th>Total Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {cart.map((product, index) => (
              <tr key={product.id}>

                <td>{index + 1}</td>

                <td>
                  <img
                    src={product.image}
                    alt={product.title}
                    width="70"
                    height="70"
                    style={{ objectFit: "contain" }}
                  />
                </td>

                <td>{product.title}</td>

                <td>
                  ${product.price}
                </td>

                <td>
                  <div className="d-flex align-items-center justify-content-center gap-2">

                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => decreaseQuantity(product)}
                    >
                      −
                    </Button>

                    <strong>
                      {product.quantity}
                    </strong>

                    <Button
                      variant="outline-success"
                      size="sm"
                      onClick={() => increaseQuantity(product)}
                    >
                      +
                    </Button>

                  </div>
                </td>

                <td>
                  <strong>
                    ${(product.price * product.quantity).toFixed(2)}
                  </strong>
                </td>

                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteProduct(product.id)}
                  >
                    Delete
                  </Button>
                </td>

              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <td colSpan="5" className="text-end">
                <strong>Grand Total</strong>
              </td>

              <td colSpan="2">
                <strong>
                  ${grandTotal.toFixed(2)}
                </strong>
              </td>
            </tr>
          </tfoot>

        </Table>
      )}

    </div>
  );
}

export default Cart;