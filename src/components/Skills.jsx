import React from "react";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills-section">
      <div className="skills-wrapper">

        <h2 className="section-title">My Skills</h2>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="icon">💻</div>
            <h3>Python</h3>
            <p>
              Strong understanding of Python fundamentals for automation and logic building.
            </p>
          </div>

          <div className="skill-card">
            <div className="icon">🤖</div>
            <h3>AI (Learning)</h3>
            <p>
              Learning machine learning basics, models, and smart automation.
            </p>
          </div>

          <div className="skill-card">
            <div className="icon">📈</div>
            <h3>Digital Marketing</h3>
            <p>
              Understanding SEO, branding, social media strategy and marketing.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
