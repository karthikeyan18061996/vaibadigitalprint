import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import About from './components/About';
import Quote from './components/Quote';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/site.css';

function App() {
  const [selection, setSelection] = useState(null);
  function requestQuote(product) {
    setSelection({ ...product });
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  }
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <Catalog onQuote={requestQuote} />
        <About />
        <Quote selection={selection} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
