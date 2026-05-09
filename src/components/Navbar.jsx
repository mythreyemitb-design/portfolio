import React, { useState } from "react";
import "./navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">Portfolio</h2>

      <div className="menu-icon" onClick={() => setOpen(!open)}>
        <div className={open ? "bar rotate1" : "bar"}></div>
        <div className={open ? "bar fade" : "bar"}></div>
        <div className={open ? "bar rotate2" : "bar"}></div>
      </div>

      <ul className={open ? "nav-links open" : "nav-links"}>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#resume">Resume</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}
