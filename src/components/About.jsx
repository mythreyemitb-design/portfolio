import React from "react";
import "./About.css";
import me from "../assets/about/me.jpg";   // 🔥 Correct import path

export default function About() {
  return (
    <section className="about-section" id="about">
      
      <h2 className="section-title">About Me</h2>

      <div className="about-container">

        {/* LEFT SIDE */}
        <div className="about-left">
          <ul className="about-list">
            <li>I am passionate about technology and creativity.</li>
            <li>I enjoy learning new skills and exploring new fields.</li>
            <li>I work on real-world projects to gain hands-on experience.</li>
            <li>I aim to grow in the tech industry and build meaningful projects.</li>
          </ul>

          <button className="cv-btn">Download CV</button>
        </div>


        {/* RIGHT SIDE */}
        <div className="about-right">
          <img src={me} alt="Me" className="about-photo" />
        </div>

      </div>
    </section>
  );
}
