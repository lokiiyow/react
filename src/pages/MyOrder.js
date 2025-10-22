import React, { useEffect, useState } from "react";

export default function MyOrder() {
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);

  const [checkoutData, setCheckoutData] = useState({
    name: "",
    email: "",
    address: "",
    paymentMethod: "Cash",
  });

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const savedCart = JSON.parse(localStorage.getItem("kapihan_cart")) || [];
    setOrders(savedOrders);
    setCart(savedCart);
  }, []);

  const updateQuantity = (list, setList, index, delta) => {
    const updated = [...list];
    const currentQty = updated[index].quantity || 1;
    updated[index].quantity = currentQty + delta;
    if (updated[index].quantity < 1) updated[index].quantity = 1;
    setList(updated);
    localStorage.setItem(list === orders ? "orders" : "kapihan_cart", JSON.stringify(updated));
  };

  const removeItemWithConfirm = (list, setList, index) => {
    if (window.confirm("Are you sure you want to remove this item?")) {
      const updated = [...list];
      updated.splice(index, 1);
      setList(updated);
      localStorage.setItem(list === orders ? "orders" : "kapihan_cart", JSON.stringify(updated));
    }
  };

  const clearOrders = () => {
    if (window.confirm("Clear all orders?")) {
      setOrders([]);
      localStorage.removeItem("orders");
    }
  };

  const clearCart = () => {
    if (window.confirm("Clear all items in cart?")) {
      setCart([]);
      localStorage.removeItem("kapihan_cart");
    }
  };

  const ordersTotal = orders.reduce((sum, o) => sum + (o.price || 0) * (o.quantity || 1), 0);
  const cartTotal = cart.reduce((sum, c) => sum + (c.price || 0) * (c.quantity || 1), 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCheckoutData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckout = (type) => {
    if (!checkoutData.name || !checkoutData.email || !checkoutData.address) {
      alert("Please fill in all fields before checkout.");
      return;
    }

    const items = type === "orders" ? orders : cart;
    if (items.length === 0) {
      alert("No items to checkout.");
      return;
    }

    let message = `Checkout Summary:\n\n`;
    message += `Name: ${checkoutData.name}\n`;
    message += `Email: ${checkoutData.email}\n`;
    message += `Address: ${checkoutData.address}\n`;
    message += `Payment Method: ${checkoutData.paymentMethod}\n\n`;
    message += `Items:\n`;

    items.forEach((item, index) => {
      const qty = item.quantity || 1;
      const price = item.price || 0;
      message += `${index + 1}. ${item.name} x${qty} - ₱${price * qty}\n`;
    });

    const totalAmount =
      type === "orders"
        ? items.reduce((sum, o) => sum + (o.price || 0) * (o.quantity || 1), 0)
        : items.reduce((sum, c) => sum + (c.price || 0) * (c.quantity || 1), 0);

    message += `\nTotal: ₱${totalAmount}\n\nProceed with checkout?`;

    if (window.confirm(message)) {
      if (type === "orders") {
        alert(`Orders checked out successfully! Total: ₱${totalAmount}`);
        setOrders([]);
        localStorage.removeItem("orders");
      } else {
        alert(`Cart items checked out successfully! Total: ₱${totalAmount}`);
        setCart([]);
        localStorage.removeItem("kapihan_cart");
      }
    }
  };

  return (
    <div className="myorder-page">
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>My Orders & Cart</h1>

      <div className="order-cart-container">
        {/* Orders Section */}
        <div className="orders-section">
          <h2>Orders</h2>
          {orders.length === 0 ? (
            <p>No orders yet.</p>
          ) : (
            <div>
              {orders.map((o, i) => (
                <div className="order-card" key={i}>
                  {o.image && <img src={o.image} alt={o.name} />}
                  <div className="order-info">
                    <strong>{o.name}</strong>
                    <p>
                      Quantity:{" "}
                      <button onClick={() => updateQuantity(orders, setOrders, i, -1)}>-</button>
                      {o.quantity || 1}
                      <button onClick={() => updateQuantity(orders, setOrders, i, 1)}>+</button>
                      {" "} | ₱{o.price} each | Total: ₱{o.price * (o.quantity || 1)}
                    </p>
                  </div>
                  <button onClick={() => removeItemWithConfirm(orders, setOrders, i)}>Remove</button>
                </div>
              ))}
              <p className="total">Total: ₱{ordersTotal}</p>
              <button onClick={clearOrders}>Clear All Orders</button>
            </div>
          )}
        </div>

        {/* Cart Section */}
        <div className="cart-section">
          <h2>Cart Items</h2>
          {cart.length === 0 ? (
            <p>No items in cart.</p>
          ) : (
            <div>
              {cart.map((c, i) => (
                <div className="cart-card" key={i}>
                  {c.image && <img src={c.image} alt={c.name} />}
                  <div className="cart-info">
                    <strong>{c.name}</strong>
                    <p>
                      Quantity:{" "}
                      <button onClick={() => updateQuantity(cart, setCart, i, -1)}>-</button>
                      {c.quantity || 1}
                      <button onClick={() => updateQuantity(cart, setCart, i, 1)}>+</button>
                      {" "} | ₱{c.price} each | Total: ₱{c.price * (c.quantity || 1)}
                    </p>
                  </div>
                  <button onClick={() => removeItemWithConfirm(cart, setCart, i)}>Remove</button>
                </div>
              ))}
              <p className="total">Total: ₱{cartTotal}</p>
              <button onClick={clearCart}>Clear Cart</button>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Section */}
      <div className="checkout-section">
        <h2>Checkout</h2>
        <form>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={checkoutData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={checkoutData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={checkoutData.address}
            onChange={handleChange}
            required
          />
          <select name="paymentMethod" value={checkoutData.paymentMethod} onChange={handleChange}>
            <option value="Cash">Cash</option>
            <option value="GCash">GCash</option>
            <option value="Card">Credit/Debit Card</option>
          </select>
          <div className="checkout-buttons">
            <button type="button" onClick={() => handleCheckout("orders")}>
              Checkout Orders
            </button>
            <button type="button" onClick={() => handleCheckout("cart")}>
              Checkout Cart
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
