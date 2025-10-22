import React from "react";

export default function About() {
  return (
    <div className="about-page">
      <section className="about-intro">
        <h2>About Kapihan</h2>
        <p>
          Kapihan Coffee & Bakes started as a humble local café where friends gathered
          to share stories over a cup of freshly brewed coffee. Today, it stands as a
          warm and welcoming space that celebrates community, creativity, and the love
          for authentic Filipino flavors.
        </p>
        <p>
          Our team of passionate baristas and bakers pour their hearts into every
          drink and pastry we serve. From hand-pulled espresso shots to our signature
          soft bread rolls, every detail matters. We believe in creating moments of
          comfort - one cup, one smile at a time.
        </p>
      </section>

      <section className="about-gallery">
        <img src="images/beans.jpg" alt="Coffee Beans" />
        <img src="images/cafe-interior.jpg" alt="Kapihan Interior" />
      </section>

      <section className="about-values">
        <h3>Our Mission</h3>
        <p>
          To serve high-quality, locally sourced coffee and pastries that bring people
          together and uplift local farmers and artisans.
        </p>

        <h3>Our Values</h3>
        <ul>
          <li>☕ Passion for excellence in every brew.</li>
          <li>🍞 Supporting local ingredients and communities.</li>
          <li>😊 Creating a friendly, inclusive space for everyone.</li>
          <li>🌱 Commitment to sustainability and minimal waste.</li>
        </ul>
      </section>

      <section className="fun-facts">
        <h2>Fun Facts About Kapihan</h2>
        <div className="facts-grid">
          <div className="fact-card">
            <h4>1. Local Beans</h4>
            <p>
              Our coffee beans come from farmers in Cavite and Bukidnon, handpicked
              and roasted to perfection.
            </p>
          </div>
          <div className="fact-card">
            <h4>2. Signature Blend</h4>
            <p>
              The “Kapihan Blend” was created after months of tasting sessions and is
              now our best-selling coffee base.
            </p>
          </div>
          <div className="fact-card">
            <h4>3. Eco-Friendly Cups</h4>
            <p>
              All our takeaway cups and straws are biodegradable because good coffee
              should never harm the planet.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
