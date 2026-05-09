import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <section id="home" className="home-section">

      <h1 className="home-title">
        Hello, I'm <span className="highlight-name">Mythreye</span>
      </h1>

      <p className="home-subtitle">
        I am an engineering student who is interested to explore the tech world.
      </p>

      <a href="#contact">
        <button className="home-btn">Contact Me</button>
      </a>

    </section>
  );
}
