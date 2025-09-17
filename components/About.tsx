import React from 'react';

const About: React.FC = () => {
  return (
    <section id="a-propos" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Notre Mission</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Au Lycée Salmi Mahmoud, nous nous engageons à offrir un environnement d'apprentissage stimulant qui encourage la curiosité intellectuelle, la pensée critique et une passion pour l'apprentissage tout au long de la vie.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Une Histoire d'Excellence</h3>
            <p className="text-gray-600 mb-4">
              Fondé en 1985, le Lycée Salmi Mahmoud a une riche histoire de réussite académique et de formation de leaders de demain. Notre corps professoral dévoué et nos programmes rigoureux préparent les élèves à réussir à l'université et au-delà.
            </p>
            <p className="text-gray-600">
              Nous croyons en une éducation holistique, axée non seulement sur les universitaires, mais aussi sur le développement du caractère, de la créativité et des compétences en leadership.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img 
              src="https://picsum.photos/800/600?random=1" 
              alt="Campus du Lycée Salmi Mahmoud" 
              className="rounded-lg shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
