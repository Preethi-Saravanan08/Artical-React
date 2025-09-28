import React from "react";
import "../component/css/footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <p>© {new Date().getFullYear()} Temples of Tamil Nadu | Crafted with 🕉️</p>
    </footer>
  );
}

export default Footer;
