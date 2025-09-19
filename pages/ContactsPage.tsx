import React from 'react';
import { CONTACTS } from '../constants';

const ContactsPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Contacts du Pôle Innovation</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CONTACTS.map((contact) => (
          <div key={contact.id} className="bg-white rounded-lg shadow-lg p-6 text-center transform hover:scale-105 transition-transform duration-300">
            <img className="w-24 h-24 rounded-full mx-auto mb-4" src={contact.avatar} alt={contact.name} />
            <h2 className="text-xl font-bold text-gray-900">{contact.name}</h2>
            <p className="text-primary font-semibold">{contact.role}</p>
            <div className="mt-4 text-left text-gray-600 space-y-2">
              <p><span className="font-bold">Email:</span> <a href={`mailto:${contact.email}`} className="text-blue-600 hover:underline">{contact.email}</a></p>
              <p><span className="font-bold">Tél:</span> {contact.phone}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactsPage;
