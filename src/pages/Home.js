import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const featured = [
    { name: "Espresso", img: "images/espresso.jpg", desc: "Bold and smooth, made from 100% Arabica beans." },
    { name: "Latte", img: "images/latte.jpg", desc: "Creamy milk blended with rich espresso shots." },
    { name: "Mocha", img: "images/mocha.jpg", desc: "A chocolate twist to your favorite coffee blend." },
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-overlay">
          <h1>Welcome to Kapihan</h1>
          <p>Where every cup tells a story.</p>
          <button onClick={() => navigate("/coffee")}>Explore Our Coffee</button>
        </div>
      </section>

      <section className="featured">
        <h2>Our Best Picks</h2>
        <div className="coffee-grid">
          {featured.map((c, i) => (
            <div className="card" key={i}>
              <img src={c.img} alt={c.name} />
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <button onClick={() => navigate("/coffee")}>Order Now</button>
            </div>
          ))}
        </div>
      </section>

      <section className="our-story">
        <div className="story-text">
          <h2>Our Story</h2>
          <p>
            Founded with passion and a love for the craft, Kapihan Coffee & Bakes began as a small local café serving
            neighbors and friends. Over time, it grew into a space where creativity and community blend as smoothly as
            our signature brew.
          </p>
          <p>
            We take pride in using locally sourced beans, freshly baked pastries, and warm smiles to make every visit a
            memorable one. Whether you're looking for a morning pick-me-up or a cozy afternoon break, Kapihan is your
            perfect stop.
          </p>
        </div>
        <div className="story-img">
          <img src="images/shop.jpg" alt="Inside Kapihan" />
        </div>
      </section>
    </div>
  );
}
