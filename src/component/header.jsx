import React from "react";
import "../component/css/header.css";

function Header() {
  return (
    <header className="header">
      <h1 className="logo">🛕 Temples of Tamil Nadu</h1>
      <nav className="nav">
        <a href="#hero">Home</a>
        <a href="#blogs">Famous Temples</a>
        <a href="#contact">Contact</a>
        <a href="#login">Login</a>
      </nav>
      
    </header>
  );
}

export default Header;
