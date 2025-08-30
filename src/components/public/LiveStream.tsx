'use client';

import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Users, Eye } from 'lucide-react';

export default function LiveStream() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [viewerCount, setViewerCount] = useState(1247);

  return (
    <section className="py-12 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">
            Diffusion en Direct
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Suivez la compétition en direct depuis les différents secteurs de pêche
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main stream */}
          <div className="lg:col-span-2">
            <div className="bg-black rounded-lg overflow-hidden shadow-2xl">
              {/* Video placeholder */}
              <div className="relative aspect-video bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center">
                <div className="text-center">
                  <Play className="h-16 w-16 text-white mb-4 mx-auto" />
                  <h3 className="text-xl font-semibold mb-2">Vue Générale - Port de Marseille</h3>
                  <p className="text-blue-200">Caméra principale sur le secteur 1</p>
                </div>
                
                {/* Live indicator */}
                <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 rounded-full flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">LIVE</span>
                </div>
                
                {/* Viewer count */}
                <div className="absolute top-4 right-4 bg-black bg-opacity-50 px-3 py-1 rounded-full flex items-center space-x-2">
                  <Eye className="h-4 w-4" />
                  <span className="text-sm">{viewerCount.toLocaleString()}</span>
                </div>
              </div>
              
              {/* Controls */}
              <div className="bg-gray-800 p-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                  
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 text-gray-300 hover:text-white transition-colors"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  
                  <div className="text-sm text-gray-300">
                    Secteur 1 - Vue d'ensemble
                  </div>
                </div>
                
                <button className="p-2 text-gray-300 hover:text-white transition-colors">
                  <Maximize className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Side panel */}
          <div className="space-y-6">
            {/* Chat */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Chat en Direct
              </h3>
              <div className="space-y-3 h-64 overflow-y-auto">
                <div className="text-sm">
                  <span className="text-blue-400 font-medium">Organisateur:</span>
                  <span className="text-gray-300 ml-2">Bienvenue à tous !</span>
                </div>
                <div className="text-sm">
                  <span className="text-green-400 font-medium">Spectateur1:</span>
                  <span className="text-gray-300 ml-2">Belle prise sur le secteur 2 !</span>
                </div>
                <div className="text-sm">
                  <span className="text-yellow-400 font-medium">Juge:</span>
                  <span className="text-gray-300 ml-2">Pesée en cours secteur 3</span>
                </div>
              </div>
              <div className="mt-4 flex">
                <input
                  type="text"
                  placeholder="Tapez votre message..."
                  className="flex-1 bg-gray-700 text-white px-3 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700 transition-colors">
                  Envoyer
                </button>
              </div>
            </div>

            {/* Other cameras */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Autres Caméras</h3>
              <div className="space-y-3">
                {[2, 3, 4, 5].map(sector => (
                  <button
                    key={sector}
                    className="w-full text-left p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Secteur {sector}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-xs text-gray-400">Actif</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">
                      {Math.floor(Math.random() * 50) + 10} spectateurs
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}