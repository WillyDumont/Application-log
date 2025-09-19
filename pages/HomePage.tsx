import React from 'react';
import { Link } from 'react-router-dom';
import { NEWSLETTERS, IDEAS, USERS, LOGGED_IN_USER_ID } from '../constants';
import { Newsletter, Idea } from '../types';

// A component for a single newsletter card
const NewsletterCard: React.FC<{ newsletter: Newsletter }> = ({ newsletter }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
    <img src={newsletter.imageUrl} alt={newsletter.title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <p className="text-sm text-gray-500 mb-2">{newsletter.date}</p>
      <h3 className="text-xl font-bold text-gray-800 mb-3">{newsletter.title}</h3>
      <p className="text-gray-600 mb-4">{newsletter.summary}</p>
      <a href="#" className="font-semibold text-primary hover:text-primary-dark transition-colors">Lire la suite &rarr;</a>
    </div>
  </div>
);

// A component for a single idea summary
const IdeaSummaryCard: React.FC<{ idea: Idea }> = ({ idea }) => {
  const author = USERS.find(u => u.id === idea.authorId);
  return (
    <div className="bg-gray-100 p-4 rounded-lg flex justify-between items-center">
      <div>
        <h4 className="font-semibold text-gray-800">{idea.title}</h4>
        <p className="text-sm text-gray-500">par {author?.name || 'Inconnu'}</p>
      </div>
      <div className="text-right">
        <p className="font-bold text-primary text-lg">{idea.votes}</p>
        <p className="text-xs text-gray-500">VOTES</p>
      </div>
    </div>
  );
};


const HomePage: React.FC = () => {
  const currentUser = USERS.find(u => u.id === LOGGED_IN_USER_ID);
  const featuredNewsletters = NEWSLETTERS.filter(n => n.featured);
  const topIdeas = [...IDEAS].sort((a, b) => b.votes - a.votes).slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Welcome Header */}
      <section className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-800">Bonjour, {currentUser?.name}!</h1>
        <p className="mt-2 text-lg text-gray-600">Bienvenue sur la plateforme d'innovation de Logistix. Prêt à changer le futur de la logistique ?</p>
        <div className="mt-6 flex space-x-4">
            <Link to="/ideas" className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg shadow-md transition-colors">
                Voir les idées
            </Link>
             <Link to="/ideas" className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg transition-colors">
                Proposer une idée
            </Link>
        </div>
      </section>

      {/* Featured News Section */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">À la une</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredNewsletters.map(newsletter => (
            <NewsletterCard key={newsletter.id} newsletter={newsletter} />
          ))}
        </div>
      </section>
      
      {/* Top Ideas & Profile Quick View */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Idées populaires</h2>
            <div className="space-y-4">
                {topIdeas.map(idea => (
                    <IdeaSummaryCard key={idea.id} idea={idea} />
                ))}
            </div>
             <div className="mt-6">
                <Link to="/ideas" className="font-semibold text-primary hover:text-primary-dark transition-colors">
                    Voir toutes les idées &rarr;
                </Link>
            </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Votre Progression</h2>
            {currentUser && (
                <>
                    <div className="flex items-center mb-4">
                        <img src={currentUser.avatar} alt={currentUser.name} className="w-16 h-16 rounded-full mr-4" />
                        <div>
                            <p className="font-bold text-lg">{currentUser.name}</p>
                            <p className="text-primary font-semibold">{currentUser.level}</p>
                        </div>
                    </div>
                    <div className="text-center">
                        <p className="text-3xl font-bold">{currentUser.points}</p>
                        <p className="text-gray-500">points</p>
                    </div>
                    <Link to="/profile" className="mt-6 w-full block text-center bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors">
                        Voir mon profil
                    </Link>
                </>
            )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
