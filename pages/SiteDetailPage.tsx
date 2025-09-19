import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SITES, USERS, CONTACTS } from '../constants';
import { Site, User, Contact } from '../types';

const StatCard: React.FC<{ value: string | number; label: string; icon: string }> = ({ value, label, icon }) => (
    <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
        <div className="text-3xl">{icon}</div>
        <div>
            <p className="text-2xl font-bold text-primary">{value}</p>
            <p className="text-sm text-gray-600">{label}</p>
        </div>
    </div>
);

const SiteDetailPage: React.FC = () => {
    const { siteId } = useParams<{ siteId: string }>();
    const site = SITES.find(s => s.id === parseInt(siteId || ''));
    
    if (!site) {
        return <div className="text-center text-red-500">Site non trouvé.</div>;
    }

    const siteUsers = USERS.filter(u => u.site === site.name);
    const siteContacts = CONTACTS.filter(c => c.siteId === site.id);
    const progressPercentage = (site.evolutionPoints / site.maxPointsForLevel) * 100;
    
    const levelColor = {
        'Bronze': 'bg-yellow-600 text-white',
        'Argent': 'bg-gray-400 text-white',
        'Or': 'bg-yellow-400 text-gray-800',
        'Platine': 'bg-blue-300 text-white',
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <header className="bg-white p-6 rounded-lg shadow-lg">
                <nav className="text-sm mb-4">
                    <Link to="/" className="text-primary hover:underline">Accueil</Link>
                    <span className="mx-2">/</span>
                    <Link to="/ideas" className="text-primary hover:underline">Idées & Interactions</Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-500">{site.name}</span>
                </nav>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div>
                        <h1 className="text-4xl font-extrabold text-gray-800">{site.name}</h1>
                        <p className="text-lg text-gray-500">Tableau de bord de performance</p>
                    </div>
                    <div className={`mt-4 sm:mt-0 px-4 py-2 text-lg font-bold rounded-lg ${levelColor[site.level]}`}>
                        Niveau {site.level}
                    </div>
                </div>
            </header>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Stats Dashboard */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-700 mb-4">Statistiques Clés</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <StatCard value={site.score} label="Score Total" icon="🏆" />
                            <StatCard value={`${site.metrics.assiduite}%`} label="Assiduité" icon="📈" />
                            <StatCard value={site.metrics.questionsPosees} label="Propositions" icon="💡" />
                            <StatCard value={site.metrics.evolutions} label="Innovations" icon="🚀" />
                        </div>
                    </section>
                    
                    {/* Progression */}
                    <section className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold text-gray-700 mb-4">Progression vers le niveau supérieur</h2>
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Points d'Évolution</span>
                            <span>{site.evolutionPoints} / {site.maxPointsForLevel}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden border">
                            <div className="bg-primary h-6 rounded-full flex items-center justify-center text-white font-bold" style={{ width: `${progressPercentage}%` }}>
                                {progressPercentage.toFixed(0)}%
                            </div>
                        </div>
                    </section>
                    
                     {/* Team on Site */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-700 mb-4">L'Équipe sur Site ({siteUsers.length})</h2>
                        <div className="bg-white p-4 rounded-lg shadow-md">
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {siteUsers.map(user => (
                                    <div key={user.id} className="text-center">
                                        <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full mx-auto mb-2 border-2 border-primary" />
                                        <p className="font-semibold text-gray-800">{user.name}</p>
                                        <p className="text-sm text-primary">{user.level}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

                {/* Right Column */}
                <aside className="space-y-8">
                    {/* Site Contacts */}
                     <section className="bg-white p-6 rounded-lg shadow-md sticky top-24">
                        <h2 className="text-xl font-bold text-gray-700 mb-4">Contacts Clés</h2>
                        <ul className="space-y-4">
                            {siteContacts.length > 0 ? siteContacts.map(contact => (
                                <li key={contact.id} className="flex items-center space-x-3">
                                    <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full" />
                                    <div>
                                        <p className="font-semibold text-gray-900">{contact.name}</p>
                                        <p className="text-sm text-gray-500">{contact.role}</p>
                                    </div>
                                </li>
                            )) : (
                                <p className="text-gray-500">Aucun contact spécifique pour ce site.</p>
                            )}
                        </ul>
                    </section>
                </aside>
            </div>
        </div>
    );
};

export default SiteDetailPage;