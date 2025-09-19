import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITES } from '../constants';
import { Site } from '../types';

const SitePerformanceCard: React.FC<{ site: Site; rank: number }> = ({ site, rank }) => {
    const progressPercentage = (site.evolutionPoints / site.maxPointsForLevel) * 100;

    const levelColor = {
        'Bronze': 'bg-yellow-600',
        'Argent': 'bg-gray-400',
        'Or': 'bg-yellow-400',
        'Platine': 'bg-blue-300',
    };

    return (
        <Link to={`/sites/${site.id}`} className="block">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer h-full">
                <img src={site.imageUrl} alt={site.name} className="w-full h-40 object-cover" />
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-gray-800">
                            <span className={`mr-2 font-black text-primary-dark ${rank === 1 ? 'text-yellow-500' : ''}`}>#{rank}</span>
                            {site.name}
                        </h3>
                        <span className={`px-3 py-1 text-sm font-semibold text-white rounded-full ${levelColor[site.level]}`}>
                            Niveau: {site.level}
                        </span>
                    </div>

                    <div>
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Évolution</span>
                            <span>{site.evolutionPoints} / {site.maxPointsForLevel}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-primary h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <p className="text-2xl font-bold text-primary">{site.metrics.assiduite}%</p>
                            <p className="text-sm text-gray-600">Assiduité</p>
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <p className="text-2xl font-bold text-primary">{site.metrics.personnesSurSite}</p>
                            <p className="text-sm text-gray-600">Personnes sur site</p>
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <p className="text-2xl font-bold text-primary">{site.metrics.questionsPosees}</p>
                            <p className="text-sm text-gray-600">Questions posées</p>
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <p className="text-2xl font-bold text-primary">{site.metrics.evolutions}</p>
                            <p className="text-sm text-gray-600">Évolutions</p>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};


const IdeasPage: React.FC = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    
    const sortedSites = [...SITES].sort((a, b) => b.score - a.score);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would dispatch an action to submit the idea
        console.log({ title, description });
        alert('Idée soumise !');
        setTitle('');
        setDescription('');
    }

    return (
        <div className="flex flex-col lg:flex-row gap-8">

            {/* Idea Submission Box (1/3) */}
            <aside className="w-full lg:w-1/3 lg:sticky top-24 self-start">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Proposez votre Idée</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="idea-title" className="block text-sm font-medium text-gray-700">Titre</label>
                            <input
                                type="text"
                                id="idea-title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                                placeholder="Un titre accrocheur"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="idea-description" className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea
                                id="idea-description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={5}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                                placeholder="Décrivez votre idée en détail..."
                                required
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg shadow-md transition-colors"
                        >
                            Soumettre mon idée
                        </button>
                    </form>
                </div>
            </aside>

            {/* Logistics Sites Performance (2/3) */}
            <main className="w-full lg:w-2/3">
                 <h1 className="text-3xl font-bold text-gray-800 mb-8">Performance des Sites Logistiques</h1>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sortedSites.map((site, index) => (
                        <SitePerformanceCard key={site.id} site={site} rank={index + 1} />
                    ))}
                 </div>
            </main>
        </div>
    );
};

export default IdeasPage;