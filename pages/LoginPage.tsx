import React from 'react';

const LoginPage: React.FC = () => {
  // In a real app, this would handle form submission and authentication
  const handleLogin = () => {
    // For this demo, we can just reload to trigger the "authenticated" state in App.tsx
    window.location.hash = '/';
    window.location.reload();
  };

  return (
    <div className="flex items-center justify-center" style={{ minHeight: 'calc(100vh - 200px)' }}>
      <div className="bg-white p-10 rounded-lg shadow-xl text-center max-w-sm w-full">
        <h1 className="text-3xl font-bold mb-4">Bienvenue sur InnovateLogix</h1>
        <p className="text-gray-600 mb-8">Connectez-vous pour participer à l'innovation.</p>
        <button
          onClick={handleLogin}
          className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg w-full transition-colors"
        >
          Se connecter (Démo)
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
