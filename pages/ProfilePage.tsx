import React from 'react';
import { LOGGED_IN_USER_ID, USERS, GAMIFICATION_LEVELS } from '../constants';
import { User, GamificationLevel } from '../types';

const getLevelDetails = (level: GamificationLevel) => {
    return GAMIFICATION_LEVELS[level];
};

const ProfilePage: React.FC = () => {
    const currentUser = USERS.find(u => u.id === LOGGED_IN_USER_ID);
    const friends = USERS.filter(u => currentUser?.friends.includes(u.id));
    const leaderboard = [...USERS].sort((a, b) => b.points - a.points);

    if (!currentUser) {
        return <div>Utilisateur non trouvé.</div>;
    }
    
    const levelDetails = getLevelDetails(currentUser.level);
    const nextLevel = Object.values(GamificationLevel)[Object.values(GamificationLevel).indexOf(currentUser.level) + 1];
    const nextLevelDetails = nextLevel ? GAMIFICATION_LEVELS[nextLevel] : null;
    const progress = nextLevelDetails ? ((currentUser.points - levelDetails.minPoints) / (nextLevelDetails.minPoints - levelDetails.minPoints)) * 100 : 100;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg">
                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                    <img className="h-32 w-32 rounded-full" src={currentUser.avatar} alt="User avatar" />
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 text-center sm:text-left">{currentUser.name}</h1>
                        <p className="text-xl text-primary font-semibold text-center sm:text-left">{currentUser.level}</p>
                    </div>
                </div>
                <div className="space-y-4 text-gray-700">
                    <p><strong className="w-40 inline-block">Site de référence :</strong> {currentUser.site}</p>
                    <p><strong className="w-40 inline-block">Équipe d'innovation :</strong> {currentUser.innovationTeam}</p>
                    <p><strong className="w-40 inline-block">Points :</strong> {currentUser.points}</p>
                </div>
                <div className="mt-8">
                    <h2 className="text-lg font-semibold mb-2">Progression</h2>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                        <div className="bg-primary h-4 rounded-full" style={{ width: `${progress}%` }}></div>
                    </div>
                     {nextLevelDetails ? (
                        <p className="text-sm text-gray-600 mt-1 text-right">{currentUser.points} / {nextLevelDetails.minPoints} points pour le niveau {nextLevelDetails.name}</p>
                    ) : (
                        <p className="text-sm text-gray-600 mt-1 text-right">Niveau maximum atteint !</p>
                    )}
                </div>
            </div>

            <div className="space-y-8">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-bold mb-4">Amis</h2>
                    <ul className="space-y-3">
                        {friends.map(friend => (
                            <li key={friend.id} className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <img className="h-10 w-10 rounded-full mr-3" src={friend.avatar} alt={friend.name} />
                                    <span>{friend.name}</span>
                                </div>
                                <span className="text-sm font-semibold text-primary">{friend.level}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-bold mb-4">Classement Général</h2>
                     <ul className="space-y-3">
                        {leaderboard.slice(0, 5).map((user, index) => (
                            <li key={user.id} className={`flex items-center justify-between p-2 rounded-md ${user.id === currentUser.id ? 'bg-primary-light text-white' : ''}`}>
                                <div className="flex items-center">
                                   <span className="font-bold w-6">{index + 1}.</span>
                                   <img className="h-8 w-8 rounded-full mr-3" src={user.avatar} alt={user.name} />
                                   <span>{user.name}</span>
                                </div>
                                <span className="font-bold">{user.points} pts</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
