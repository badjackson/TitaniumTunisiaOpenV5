'use client';

import React, { useState } from 'react';
import { MapPin, Users, Fish, Clock, Info } from 'lucide-react';

interface Sector {
  id: number;
  name: string;
  competitors: number;
  catches: number;
  status: 'active' | 'break' | 'finished';
  coordinates: { x: number; y: number };
}

export default function BeachMap() {
  const [selectedSector, setSelectedSector] = useState<number | null>(null);

  const sectors: Sector[] = [
    { id: 1, name: 'Jetée Nord', competitors: 32, catches: 78, status: 'active', coordinates: { x: 20, y: 30 } },
    { id: 2, name: 'Plage Centrale', competitors: 28, catches: 65, status: 'active', coordinates: { x: 45, y: 60 } },
    { id: 3, name: 'Rochers Sud', competitors: 35, catches: 89, status: 'break', coordinates: { x: 70, y: 45 } },
    { id: 4, name: 'Port de Plaisance', competitors: 31, catches: 72, status: 'active', coordinates: { x: 25, y: 75 } },
    { id: 5, name: 'Calanque Est', competitors: 30, catches: 56, status: 'active', coordinates: { x: 80, y: 20 } },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'break': return 'bg-yellow-500';
      case 'finished': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'break': return 'Pause';
      case 'finished': return 'Terminé';
      default: return 'Inconnu';
    }
  };

  return (
    <section className="py-12 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Carte des Secteurs
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Visualisez l'activité en temps réel sur chaque secteur de pêche
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="relative bg-gradient-to-br from-blue-200 to-blue-400 rounded-lg h-96 overflow-hidden">
                {/* Map background */}
                <div className="absolute inset-0 bg-blue-300 opacity-50"></div>
                
                {/* Coastline */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path
                    d="M0,70 Q20,65 40,70 T80,75 L100,80 L100,100 L0,100 Z"
                    fill="#8B5CF6"
                    fillOpacity="0.3"
                  />
                  <path
                    d="M0,70 Q20,65 40,70 T80,75 L100,80"
                    stroke="#6D28D9"
                    strokeWidth="0.5"
                    fill="none"
                  />
                </svg>

                {/* Sectors */}
                {sectors.map((sector) => (
                  <div
                    key={sector.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    style={{
                      left: `${sector.coordinates.x}%`,
                      top: `${sector.coordinates.y}%`,
                    }}
                    onClick={() => setSelectedSector(selectedSector === sector.id ? null : sector.id)}
                  >
                    <div className={`w-6 h-6 rounded-full ${getStatusColor(sector.status)} border-2 border-white shadow-lg animate-pulse`}></div>
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-2 min-w-max">
                      <div className="text-xs font-semibold text-gray-900">Secteur {sector.id}</div>
                      <div className="text-xs text-gray-600">{sector.name}</div>
                    </div>
                  </div>
                ))}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Légende</h4>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-gray-700">Actif</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-xs text-gray-700">Pause</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-xs text-gray-700">Terminé</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sector details */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Détails des Secteurs
              </h3>
              
              <div className="space-y-4">
                {sectors.map((sector) => (
                  <div
                    key={sector.id}
                    className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      selectedSector === sector.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedSector(selectedSector === sector.id ? null : sector.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">
                        Secteur {sector.id}
                      </h4>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(sector.status)}`}>
                        {getStatusText(sector.status)}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">{sector.name}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">{sector.competitors} compétiteurs</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Fish className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">{sector.catches} prises</span>
                      </div>
                    </div>
                    
                    {selectedSector === sector.id && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Moyenne/compétiteur:</span>
                            <div className="font-semibold text-gray-900">
                              {(sector.catches / sector.competitors).toFixed(1)} prises
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Activité:</span>
                            <div className="font-semibold text-gray-900">
                              {sector.status === 'active' ? 'Très active' : 'Modérée'}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Weather info */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Conditions Météo
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Température:</span>
                  <span className="font-semibold">18°C</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Vent:</span>
                  <span className="font-semibold">15 km/h NE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Marée:</span>
                  <span className="font-semibold">Montante</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Visibilité:</span>
                  <span className="font-semibold">Excellente</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}