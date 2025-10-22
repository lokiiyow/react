import React from "react";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for reaching out! We'll get back to you soon.");
    e.target.reset();
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <img
          src="images/contact-coffee.jpg"
          alt="Contact Kapihan"
          className="contact-hero-img"
        />
        <div className="contact-hero-text">
          <h1>Get in Touch with Kapihan</h1>
          <p>
            Whether you have questions, feedback, or just want to say hello,
            we’d love to hear from you. Visit us in-store or drop a message below!
          </p>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <h2>Our Café</h2>
          <p>📍 Katapatan, Cabuyao City, Laguna, Philippines</p>
          <p>📞 (02) 456-7890</p>
          <p>📧 kapihan@gmail.com</p>
          <p>🕒 Open daily: 7:00 AM - 9:00 PM</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" required></textarea>
          <button type="submit">Submit</button>
        </form>
      </section>
    </div>
  );
}
