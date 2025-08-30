'use client';

import React from 'react';
import { Award, Star, Heart } from 'lucide-react';

export default function Sponsors() {
  const sponsors = [
    { name: 'Pêche & Mer', category: 'Partenaire Principal', logo: '🎣' },
    { name: 'Équipements Marins', category: 'Équipement', logo: '⚓' },
    { name: 'Ville de Marseille', category: 'Institutionnel', logo: '🏛️' },
    { name: 'Fédération Régionale', category: 'Organisateur', logo: '🏆' },
    { name: 'Restaurant du Port', category: 'Restauration', logo: '🍽️' },
    { name: 'Hôtel Méditerranée', category: 'Hébergement', logo: '🏨' },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Nos Partenaires
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Merci à tous nos partenaires qui rendent cette compétition possible
          </p>
        </div>

        {/* Sponsors grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {sponsors.map((sponsor, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-4xl mb-4">{sponsor.logo}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{sponsor.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{sponsor.category}</p>
              <div className="flex justify-center">
                <Star className="h-4 w-4 text-yellow-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-center text-white">
          <Award className="h-12 w-12 mx-auto mb-4 text-yellow-400" />
          <h3 className="text-2xl font-bold mb-4">Devenez Partenaire</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Rejoignez-nous pour soutenir la pêche sportive et bénéficier d'une visibilité 
            exceptionnelle auprès de notre communauté passionnée.
          </p>
          <button className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
            <Heart className="inline h-5 w-5 mr-2" />
            Nous Contacter
          </button>
        </div>
      </div>
    </section>
  );
}