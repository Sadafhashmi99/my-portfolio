import React from 'react';
import Navbar from './Common/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Services from './Components/Services';
import Work from './Components/Work';
import Skills from './Components/Skills';
import Contact from './Components/Contact';
import Footer from './Common/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-[var(--dark-bg)] text-white">
      <Navbar />
      <main>
        <Home />
        <About />
        <Services />
        <Work />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;


