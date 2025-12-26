import React from "react";
import '../App.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">InterLink</div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#internship">Internship</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
