import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import StudentLife from './components/StudentLife';
import News from './components/News';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-gray-50 font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <StudentLife />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
