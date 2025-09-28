import React, { useState, useEffect } from "react";
import "../component/css/hero.css";

function Hero() {
  const [showImage, setShowImage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowImage(true), 1800); // 1.8 seconds after text
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <h2>Discover the Spiritual Heritage of Tamil Nadu</h2>
        <p>From majestic gopurams to ancient stories carved in stone 🛕</p>
      </div>
      {showImage && (
        <img 
          src="https://www.tripsavvy.com/thmb/m0UXW7btnS100RvrmI35bfOYWwg=/3000x2000/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-540115304-c91172725e8143898e263a3500b19d39.jpg"
          alt="Meenakshi Amman Temple"
          className="hero-img"
        />
      )}
    </section>
  );
}

export default Hero;
