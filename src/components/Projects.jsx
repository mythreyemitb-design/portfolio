import React from "react";
import "./Projects.css";
import portfolioImg from "../assets/projects/portfolio.jpg";
import bloodImg from "../assets/projects/bloodbank.jpg";

export default function Projects() {
  const projects = [
    {
      img: portfolioImg,
      title: "Portfolio Website",
      desc: "A fully responsive portfolio built with React showcasing my skills and work.",
    },
    {
      img: bloodImg,
      title: "Blood Bank Donor System",
      desc: "A platform that connects blood donors with recipients efficiently.",
    },
  ];

  return (
    <section id="projects" className="section-white">
      <h2 className="section-title">My Projects</h2>

      <div className="cards-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <img src={p.img} alt={p.title} className="project-img" />
            <div className="project-info">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
