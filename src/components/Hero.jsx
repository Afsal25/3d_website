import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="section">
      <div className="container grid-2">
        <div className="content-wrapper">
          <h1>Experience the <span className="text-gradient">Future</span> in Your Hands</h1>
          <p>The new Nexus 3D brings revolutionary holographic displays and premium aesthetics. Shine with every scroll.</p>
          <a href="#sales" className="btn-primary shine-effect">Explore Models</a>
        </div>
        <div className="image-wrapper animate-float">
          <div className="glow-bg"></div>
          <img src="/hero_phone.png" alt="Nexus 3D Smartphone" className="shine-effect" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
