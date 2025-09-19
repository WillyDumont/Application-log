import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center">
        <p>&copy; {new Date().getFullYear()} InnovateLogix. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
