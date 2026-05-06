import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sales from './components/Sales';
import Service from './components/Service';
import Booking from './components/Booking';
import PhoneAnimation from './components/PhoneAnimation';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <PhoneAnimation />
      <Navbar />
      <main>
        <Hero />
        <Sales />
        <Service />
        <Booking />
      </main>
      <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '4rem' }}>
        <p>© 2026 Nexus 3D. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
