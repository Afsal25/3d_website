import React from 'react';

const Service = () => {
  return (
    <section id="service" className="section">
      <div className="container grid-2">
        <div className="content-wrapper">
          <h2>World-Class <span className="text-gradient">Service</span></h2>
          <p>Your premium device deserves premium care. Enjoy 24/7 holographic diagnostics, instant part replacements, and lifetime technical support.</p>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li className="glass-panel" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: 'var(--accent-green)', fontSize: '1.5rem' }}>✓</span> Rapid Diagnostics
            </li>
            <li className="glass-panel" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: 'var(--accent-green)', fontSize: '1.5rem' }}>✓</span> OEM Parts Guarantee
            </li>
            <li className="glass-panel" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: 'var(--accent-green)', fontSize: '1.5rem' }}>✓</span> Concierge Repair
            </li>
          </ul>
        </div>
        <div className="image-wrapper animate-float">
          <div className="glow-bg" style={{background: 'var(--accent-green)'}}></div>
          <img src="/service_phone.png" alt="Nexus 3D Service" className="shine-effect" />
        </div>
      </div>
    </section>
  );
};

export default Service;
