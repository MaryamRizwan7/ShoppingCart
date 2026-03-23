import React, { useState } from "react";

const products = [
    { id: 1, name: "Apple", price: 1.5 },
    { id: 2, name: "Banana", price: 0.9 },
    { id: 3, name: "Orange", price: 1.2 },
    { id: 4, name: "Mango", price: 2.0 },
];

function Cart() {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart((prev) => {
            const exists = prev.find((item) => item.id === product.id);
            if (exists) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...prev, { ...product, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    const changeQuantity = (id, quantity) => {
        if (quantity < 1) return;
        setCart((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity } : item
            )
        );
    };

    const total = cart.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    return (
        <div>
            {/* Products */}
            <h2>Products</h2>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: "30px" }}>
                {products.map((prod) => (
                    <div key={prod.id} style={{
                        border: "1px solid #ddd",
                        padding: "15px",
                        borderRadius: "8px",
                        width: "150px",
                        textAlign: "center",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
                    }}>
                        <h3>{prod.name}</h3>
                        <p>${prod.price.toFixed(2)}</p>
                        <button
                            onClick={() => addToCart(prod)}
                            style={{
                                padding: "6px 12px",
                                backgroundColor: "#4CAF50",
                                color: "white",
                                border: "none",
                                borderRadius: "4px",
                                cursor: "pointer"
                            }}
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>

            {/* Cart */}
            <h2>Cart</h2>
            {cart.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ borderBottom: "2px solid #ddd" }}>
                            <th style={{ textAlign: "left", padding: "8px" }}>Item</th>
                            <th style={{ textAlign: "center", padding: "8px" }}>Price</th>
                            <th style={{ textAlign: "center", padding: "8px" }}>Quantity</th>
                            <th style={{ textAlign: "center", padding: "8px" }}>Total</th>
                            <th style={{ padding: "8px" }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map((item) => (
                            <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
                                <td style={{ padding: "8px" }}>{item.name}</td>
                                <td style={{ textAlign: "center", padding: "8px" }}>${item.price.toFixed(2)}</td>
                                <td style={{ textAlign: "center", padding: "8px" }}>
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => changeQuantity(item.id, parseInt(e.target.value))}
                                        style={{ width: "50px", textAlign: "center" }}
                                    />
                                </td>
                                <td style={{ textAlign: "center", padding: "8px" }}>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </td>
                                <td style={{ textAlign: "center", padding: "8px" }}>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{
                                            padding: "4px 8px",
                                            backgroundColor: "#f44336",
                                            color: "white",
                                            border: "none",
                                            borderRadius: "4px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <h3 style={{ marginTop: "20px", textAlign: "right" }}>Total: ${total.toFixed(2)}</h3>
        </div>
    );
}

export default Cart;