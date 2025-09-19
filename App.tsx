import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import IdeasPage from './pages/IdeasPage';
import ContactsPage from './pages/ContactsPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import SiteDetailPage from './pages/SiteDetailPage';
import { USERS, LOGGED_IN_USER_ID } from './constants';

// For this demo, we'll use a simple auth state.
// In a real app, this would be managed with context or a state management library.
const isAuthenticated = true; // Let's assume the user is logged in.
const currentUser = USERS.find(u => u.id === LOGGED_IN_USER_ID);

const App: React.FC = () => {
  if (!currentUser) {
    return <div>Error: Current user not found.</div>;
  }

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        {isAuthenticated && <Header user={currentUser} />}
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={isAuthenticated ? <HomePage /> : <Navigate to="/login" />} />
            <Route path="/ideas" element={isAuthenticated ? <IdeasPage /> : <Navigate to="/login" />} />
            <Route path="/sites/:siteId" element={isAuthenticated ? <SiteDetailPage /> : <Navigate to="/login" />} />
            <Route path="/contacts" element={isAuthenticated ? <ContactsPage /> : <Navigate to="/login" />} />
            <Route path="/profile" element={isAuthenticated ? <ProfilePage /> : <Navigate to="/login" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        {isAuthenticated && <Footer />}
      </div>
    </Router>
  );
};

export default App;