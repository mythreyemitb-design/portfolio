import React from "react";
import "./Resume.css";

export default function Resume() {
  return (
    <section id="resume" className="section-white">
      <h2 className="section-title">My Resume</h2>

      <div className="resume-box">
        <p>Download my latest resume to explore skills, projects & education.</p>

        <a href="/resume.pdf" download className="resume-btn">
          Download Resume
        </a>
      </div>
    </section>
  );
}
