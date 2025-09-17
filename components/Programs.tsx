import React from 'react';

// Fix: Replaced JSX.Element with React.ReactNode to resolve type error.
const ProgramCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out text-center">
    <div className="flex justify-center items-center mb-6">
        <div className="bg-blue-100 text-blue-600 rounded-full p-4">
            {icon}
        </div>
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const ScienceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l-2.387-.477zM12 12a3 3 0 100-6 3 3 0 000 6z" /></svg>;
const ArtsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z" /></svg>;
const EconomicsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;

const Programs: React.FC = () => {
  const programs = [
    {
      icon: <ScienceIcon />,
      title: 'Sciences Expérimentales',
      description: 'Explorez les domaines de la biologie, de la chimie et de la physique avec une approche pratique en laboratoire.',
    },
    {
      icon: <ArtsIcon />,
      title: 'Lettres et Sciences Humaines',
      description: 'Plongez dans la littérature, la philosophie et l\'histoire pour développer une pensée critique et une compréhension culturelle.',
    },
    {
      icon: <EconomicsIcon />,
      title: 'Sciences Économiques',
      description: 'Maîtrisez les principes de la micro et macroéconomie, de la finance et de la gestion pour comprendre le monde des affaires.',
    },
  ];

  return (
    <section id="programmes" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Nos Programmes Académiques</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Nous offrons une gamme de programmes rigoureux conçus pour défier les étudiants et les préparer à un avenir réussi.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <ProgramCard key={index} {...program} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;