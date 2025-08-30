'use client';

import React from 'react';
import { Trophy, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Trophy className="h-8 w-8 text-yellow-400" />
              <div>
                <h3 className="text-xl font-bold">Compétition Pêche</h3>
                <p className="text-sm text-gray-400">Championnat Régional 2025</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Plateforme officielle de suivi et de gestion du Championnat Régional de Pêche 2025. 
              Résultats en temps réel, classements live et statistiques détaillées.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-300">contact@peche-competition.fr</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-300">+33 4 91 XX XX XX</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-300">Port de Marseille</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liens Rapides</h4>
            <ul className="space-y-2">
              <li><a href="/reglement" className="text-sm text-gray-300 hover:text-white transition-colors">Règlement</a></li>
              <li><a href="/inscription" className="text-sm text-gray-300 hover:text-white transition-colors">Inscription</a></li>
              <li><a href="/resultats" className="text-sm text-gray-300 hover:text-white transition-colors">Résultats</a></li>
              <li><a href="/contact" className="text-sm text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © 2025 Fédération de Pêche. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}