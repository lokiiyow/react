import React from "react";
import "../App.css";

const Coffee = () => {
  const menuItems = [
    { name: "Cappuccino", description: "Rich espresso topped with foamed milk and cocoa powder.", price: 120, image: "images/cappuccino.jpg" },
    { name: "Latte", description: "Smooth espresso with steamed milk and a light foam layer.", price: 110, image: "images/latte.jpg" },
    { name: "Americano", description: "Espresso with hot water for a bold, classic flavor.", price: 100, image: "images/americano.jpg" },
    { name: "Mocha", description: "Chocolate and coffee combined for a sweet caffeine fix.", price: 130, image: "images/mocha.jpg" },
    { name: "Caramel Macchiato", description: "Espresso and milk topped with caramel drizzle.", price: 135, image: "images/caramel-macchiato.jpg" },
    { name: "Iced Coffee", description: "Cold brewed coffee served over ice with optional cream.", price: 95, image: "images/iced-coffee.jpg" },
    { name: "Croissant", description: "Freshly baked buttery pastry that pairs perfectly with coffee.", price: 70, image: "images/croissant.jpg" },
    { name: "Banana Bread", description: "Soft homemade banana bread with a sweet aroma.", price: 85, image: "images/banana-bread.jpg" },
  ];

  const handleAdd = (item, key, typeName) => {
    const confirmAdd = window.confirm(`Add ${item.name} to ${typeName}?`);
    if (!confirmAdd) return;

    let saved = JSON.parse(localStorage.getItem(key)) || [];

    const existingIndex = saved.findIndex(i => i.name === item.name);

    if (existingIndex >= 0) {
      saved[existingIndex].quantity += 1;
      saved[existingIndex].total = saved[existingIndex].price * saved[existingIndex].quantity;
    } else {
      saved.push({ ...item, quantity: 1, total: item.price });
    }

    localStorage.setItem(key, JSON.stringify(saved));
    alert(`${item.name} successfully added to ${typeName}!`);
  };

  return (
    <section className="coffee-page">
      <h2>Our Coffee & Pastries</h2>
      <p className="coffee-intro">
        Explore our handpicked selection of coffee blends and freshly baked
        pastries made with love. Enjoy every sip and bite at Kapihan!
      </p>

      <div className="coffee-grid">
        {menuItems.map((item, index) => (
          <div key={index} className="coffee-card">
            <img src={item.image} alt={item.name} className="coffee-image" />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p className="price">₱{item.price}</p>
            <div className="coffee-buttons">
              <button onClick={() => handleAdd(item, "orders", "Orders")} className="order-btn">
                Order Now
              </button>
              <button onClick={() => handleAdd(item, "kapihan_cart", "Cart")} className="cart-btn">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Coffee;
