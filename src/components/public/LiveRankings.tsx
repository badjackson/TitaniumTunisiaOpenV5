'use client';

import React, { useState, useEffect } from 'react';
import { Trophy, Fish, User, Clock, TrendingUp, Medal, Crown, Award, MapPin } from 'lucide-react';
import { useFirestoreSync } from '@/components/providers/FirestoreSyncProvider';

export default function LiveRankings() {
  const { data, isLoading, error } = useFirestoreSync();
  const [selectedSector, setSelectedSector] = useState<number | 'all'>('all');

  const filteredCompetitors = selectedSector === 'all' 
    ? data.competitors 
    : data.competitors.filter(c => c.sector === selectedSector);

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1: return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2: return <Medal className="h-5 w-5 text-gray-400" />;
      case 3: return <Award className="h-5 w-5 text-amber-600" />;
      default: return <Trophy className="h-5 w-5 text-gray-400" />;
    }
  };

  const getPositionColor = (position: number) => {
    switch (position) {
      case 1: return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
      case 2: return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white';
      case 3: return 'bg-gradient-to-r from-amber-400 to-amber-600 text-white';
      default: return 'bg-white text-gray-900';
    }
  };

  const formatTimeAgo = (date: Date | null) => {
    if (!date) return 'Aucune prise';
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes < 1) return 'À l\'instant';
    if (minutes < 60) return `Il y a ${minutes}min`;
    const hours = Math.floor(minutes / 60);
    return `Il y a ${hours}h${minutes % 60}min`;
  };

  if (error) {
    return (
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="text-red-600 mb-4">Erreur de chargement des données</div>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Classement en Direct
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Suivez les positions des compétiteurs en temps réel
          </p>
          
          <div className="mt-6 inline-flex items-center space-x-2 bg-red-100 text-red-800 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Mise à jour en temps réel</span>
          </div>
        </div>

        {/* Filtres par secteur */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 rounded-lg p-1 flex space-x-1">
            <button
              onClick={() => setSelectedSector('all')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedSector === 'all'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Tous les secteurs
            </button>
            {[1, 2, 3, 4, 5].map(sector => (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedSector === sector
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Secteur {sector}
              </button>
            ))}
          </div>
        </div>

        {/* Classement */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Chargement du classement...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCompetitors.map((competitor, index) => (
              <div
                key={competitor.id}
                className={`rounded-lg shadow-md p-6 transition-all duration-300 hover:shadow-lg ${getPositionColor(competitor.position)}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      {getPositionIcon(competitor.position)}
                      <span className="text-2xl font-bold">#{competitor.position}</span>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold">{competitor.fullName}</h3>
                      <div className="flex items-center space-x-4 text-sm opacity-75">
                        <span>Boîte #{competitor.boxNumber}</span>
                        <span>#{competitor.registrationNumber}</span>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>Secteur {competitor.sector}</span>
                        </div>
                      </div>
                      {competitor.club && (
                        <p className="text-xs opacity-60 mt-1">{competitor.club}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-2xl font-bold">{competitor.totalWeight.toFixed(2)} kg</div>
                      <div className="text-sm opacity-75">Poids Total</div>
                    </div>
                    
                    <div>
                      <div className="text-2xl font-bold">{competitor.fishCount}</div>
                      <div className="text-sm opacity-75">Poissons</div>
                    </div>
                    
                    <div>
                      <div className="text-2xl font-bold">{competitor.biggestFish.toFixed(1)} kg</div>
                      <div className="text-sm opacity-75">Plus Gros</div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center space-x-1 text-sm opacity-75">
                      <Clock className="h-4 w-4" />
                      <span>{formatTimeAgo(competitor.lastCatch)}</span>
                    </div>
                    {competitor.position <= 3 && (
                      <div className="mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500 inline" />
                        <span className="text-sm ml-1">En forme</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {filteredCompetitors.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <Fish className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Aucun compétiteur trouvé pour ce secteur</p>
              </div>
            )}
          </div>
        )}

        {/* Podium */}
        {!isLoading && data.competitors.length >= 3 && (
          <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Podium Actuel</h3>
            <div className="flex justify-center items-end space-x-8">
              {/* 2ème place */}
              <div className="text-center">
                <div className="bg-gray-300 rounded-lg p-6 mb-4 h-32 flex items-end justify-center">
                  <div className="text-center">
                    <Medal className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                    <div className="text-lg font-bold text-gray-800">{data.competitors[1]?.fullName}</div>
                    <div className="text-xs text-gray-600">Boîte #{data.competitors[1]?.boxNumber}</div>
                    <div className="text-sm text-gray-600">{data.competitors[1]?.totalWeight.toFixed(2)} kg</div>
                  </div>
                </div>
                <div className="text-xl font-bold text-gray-700">2ème</div>
              </div>
              
              {/* 1ère place */}
              <div className="text-center">
                <div className="bg-yellow-400 rounded-lg p-6 mb-4 h-40 flex items-end justify-center">
                  <div className="text-center">
                    <Crown className="h-10 w-10 text-yellow-800 mx-auto mb-2" />
                    <div className="text-xl font-bold text-yellow-900">{data.competitors[0]?.fullName}</div>
                    <div className="text-xs text-yellow-800">Boîte #{data.competitors[0]?.boxNumber}</div>
                    <div className="text-sm text-yellow-800">{data.competitors[0]?.totalWeight.toFixed(2)} kg</div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-yellow-600">1er</div>
              </div>
              
              {/* 3ème place */}
              <div className="text-center">
                <div className="bg-amber-500 rounded-lg p-6 mb-4 h-28 flex items-end justify-center">
                  <div className="text-center">
                    <Award className="h-7 w-7 text-amber-800 mx-auto mb-2" />
                    <div className="text-lg font-bold text-amber-900">{data.competitors[2]?.fullName}</div>
                    <div className="text-xs text-amber-800">Boîte #{data.competitors[2]?.boxNumber}</div>
                    <div className="text-sm text-amber-800">{data.competitors[2]?.totalWeight.toFixed(2)} kg</div>
                  </div>
                </div>
                <div className="text-xl font-bold text-amber-600">3ème</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}