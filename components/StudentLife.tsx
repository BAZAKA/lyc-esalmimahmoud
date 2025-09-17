import React from 'react';

const GalleryImage: React.FC<{ src: string; alt: string; title: string; }> = ({ src, alt, title }) => (
    <div className="relative overflow-hidden rounded-lg group">
        <img src={src} alt={alt} className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"/>
        <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
        <div className="absolute bottom-0 left-0 p-4">
            <h3 className="text-white text-lg font-bold">{title}</h3>
        </div>
    </div>
);

const StudentLife: React.FC = () => {
  return (
    <section id="vie-etudiante" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Vie Étudiante Épanouissante</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            L'éducation va au-delà des salles de classe. Découvrez nos clubs, nos sports et nos activités qui enrichissent l'expérience de nos étudiants.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <GalleryImage src="https://picsum.photos/600/400?random=10" alt="Club de sciences" title="Club de Sciences"/>
            <GalleryImage src="https://picsum.photos/600/400?random=11" alt="Équipe de football" title="Équipe de Football"/>
            <GalleryImage src="https://picsum.photos/600/400?random=12" alt="Atelier d'art" title="Atelier d'Art"/>
            <GalleryImage src="https://picsum.photos/600/400?random=13" alt="Club de débat" title="Club de Débat"/>
        </div>
      </div>
    </section>
  );
};

export default StudentLife;
