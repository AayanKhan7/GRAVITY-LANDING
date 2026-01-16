import React from 'react';
import Navbar from './components/ui/Navbar';
import Hero from './components/ui/Hero';
import Scene from './components/canvas/Scene';
import './App.css';

function App() {
  return (
    <>
      {/* 3D Background */}
      <div className="canvas-container">
        <Scene />
      </div>

      {/* UI Overlay */}
      <div className="content-container">
        <Navbar />

        {/* Hero Section */}
        <section id="hero">
          <Hero />
        </section>
      </div>
    </>
  );
}

export default App;
