import React from 'react';

interface NewsItemProps {
  date: string;
  day: string;
  title: string;
  excerpt: string;
}

const NewsItem: React.FC<NewsItemProps> = ({ date, day, title, excerpt }) => (
  <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex items-start space-x-6 p-6">
    <div className="flex-shrink-0 text-center bg-blue-500 text-white rounded-md px-4 py-2 shadow-lg">
        <p className="text-3xl font-bold">{day}</p>
        <p className="text-sm uppercase">{date}</p>
    </div>
    <div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600">{excerpt}</p>
    </div>
  </div>
);

const News: React.FC = () => {
  const newsItems = [
    {
      date: 'SEPT',
      day: '15',
      title: 'Rentrée Scolaire 2024-2025',
      excerpt: 'Nous sommes ravis d\'accueillir nos élèves, anciens et nouveaux, pour une autre année d\'apprentissage et de découverte.',
    },
    {
      date: 'OCT',
      day: '22',
      title: 'Journée Portes Ouvertes',
      excerpt: 'Venez découvrir notre campus, rencontrer notre personnel et en apprendre davantage sur nos programmes exceptionnels.',
    },
    {
      date: 'NOV',
      day: '18',
      title: 'Compétition Scientifique Inter-écoles',
      excerpt: 'Nos élèves se préparent à participer à la compétition scientifique annuelle, mettant en valeur leur innovation et leur talent.',
    },
  ];

  return (
    <section id="actualites" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Actualités et Événements</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Restez informé des dernières nouvelles et des événements à venir au Lycée Salmi Mahmoud.
          </p>
        </div>
        <div className="max-w-4xl mx-auto space-y-8">
          {newsItems.map((item, index) => (
            <NewsItem key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
