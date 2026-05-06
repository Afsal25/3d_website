import React from 'react';

const Sales = () => {
  return (
    <section id="sales" className="section">
      <div className="container grid-2">
        <div className="image-wrapper animate-float">
          <div className="glow-bg" style={{background: 'var(--accent-purple)'}}></div>
          <img src="/hero_phone.png" alt="Nexus 3D Pro" className="shine-effect" />
        </div>
        <div className="content-wrapper">
          <h2>Premium <span className="text-gradient">Performance</span></h2>
          <p>Unleash the power of the next generation neural engine. With glassmorphism body and deep 8K resolution, it's not just a phone, it's a statement.</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div className="glass-panel" style={{ padding: '1rem', flex: 1, minWidth: '150px' }}>
              <h3 style={{ color: 'var(--accent-blue)' }}>$999</h3>
              <p style={{ margin: 0 }}>Nexus 3D Base</p>
            </div>
            <div className="glass-panel" style={{ padding: '1rem', flex: 1, minWidth: '150px' }}>
              <h3 style={{ color: 'var(--accent-purple)' }}>$1299</h3>
              <p style={{ margin: 0 }}>Nexus 3D Pro</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sales;
