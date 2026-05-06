import React from 'react';

const Booking = () => {
  return (
    <section id="booking" className="section">
      <div className="container grid-2">
        <div className="image-wrapper animate-float">
          <div className="glow-bg" style={{background: 'var(--accent-blue)'}}></div>
          <img src="/booking_phone.png" alt="Nexus 3D Booking" className="shine-effect" />
        </div>
        <div className="content-wrapper">
          <h2>Reserve <span className="text-gradient">Yours</span></h2>
          <p>Be the first to experience the future. Pre-order your Nexus 3D or book a personalized demo session with our experts today.</p>
          <form className="glass-panel booking-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label>Interest</label>
              <select>
                <option>Pre-order Nexus 3D</option>
                <option>Pre-order Nexus 3D Pro</option>
                <option>Book a Demo</option>
                <option>Service Appointment</option>
              </select>
            </div>
            <button type="submit" className="btn-primary shine-effect" style={{ border: 'none', cursor: 'pointer', marginTop: '1rem' }}>
              Confirm Reservation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;
