import React, { useState } from "react";
import "./App.css";

function App() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Message sent successfully!");
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Matrix 360 AI Consulting</h1>
        <p>Smarter solutions powered by AI</p>
      </header>

      <section className="services">
        <h2>Our Services</h2>
        <p>We help businesses integrate AI into workflows for speed, efficiency, and innovation.</p>
      </section>

      <section className="contact">
        <h2>Contact Us</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send</button>
        </form>
        <p>{status}</p>
      </section>
    </div>
  );
}

export default App;

