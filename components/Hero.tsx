import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="accueil" className="relative h-screen flex items-center justify-center text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}
      ></div>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 animate-fade-in-down">
          Bienvenue au Lycée Salmi Mahmoud
        </h1>
        <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto animate-fade-in-up">
          Forger l'avenir par l'excellence académique et le développement personnel.
        </p>
        <a
          href="#a-propos"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105 animate-fade-in-up"
        >
          Découvrir Notre École
        </a>
      </div>
    </section>
  );
};

export default Hero;
