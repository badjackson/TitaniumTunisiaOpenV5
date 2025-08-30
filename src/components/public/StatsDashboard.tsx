'use client';

import React, { useState, useEffect } from 'react';
import { Users, Fish, Trophy, Clock, TrendingUp, MapPin, BarChart3, Activity } from 'lucide-react';
import { useFirestoreSync } from '@/components/providers/FirestoreSyncProvider';

export default function StatsDashboard() {
  const { data, isLoading, error } = useFirestoreSync();
  const [isLive, setIsLive] = useState(true);

  // Calculate stats from Firestore data
  const stats = {
    totalCompetitors: data.competitors.length,
    totalCatches: data.catches.length,
    activeSectors: [...new Set(data.competitors.map(c => c.sector))].length,
    timeRemaining: data.competition?.status === 'active' ? '2h 15m' : 'Terminé',
    averageWeight: data.catches.length > 0 
      ? (data.catches.reduce((sum, c) => sum + c.weight, 0) / data.catches.length).toFixed(1)
      : '0.0',
    biggestCatch: data.catches.length > 0 
      ? Math.max(...data.catches.map(c => c.weight)).toFixed(1)
      : '0.0',
    leadingCompetitor: data.competitors[0]?.fullName || 'Aucun',
    totalWeight: data.competitors.reduce((sum, c) => sum + c.totalWeight, 0).toFixed(1),
    competitorsWithCatches: data.competitors.filter(c => c.fishCount > 0).length,
    averageCatchesPerCompetitor: data.competitors.length > 0 
      ? (data.catches.length / data.competitors.length).toFixed(1)
      : '0.0'
  };

  const statCards = [
    {
      title: 'Compétiteurs Inscrits',
      value: stats.totalCompetitors,
      icon: Users,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: `${stats.competitorsWithCatches} actifs`,
      changeType: 'info'
    },
    {
      title: 'Prises Enregistrées',
      value: stats.totalCatches,
      icon: Fish,
      color: 'bg-green-500',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50',
      change: `+${data.catches.filter(c => {
        const now = new Date();
        const catchTime = c.timestamp;
        return (now.getTime() - catchTime.getTime()) < 3600000; // Last hour
      }).length} dernière heure`,
      changeType: 'increase'
    },
    {
      title: 'Secteurs Actifs',
      value: stats.activeSectors,
      icon: MapPin,
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
      bgColor: 'bg-purple-50',
      change: '5/5',
      changeType: 'stable'
    },
    {
      title: 'Temps Restant',
      value: stats.timeRemaining,
      icon: Clock,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
      change: data.competition?.status || 'Actif',
      changeType: 'info'
    },
    {
      title: 'Poids Moyen/Prise',
      value: `${stats.averageWeight} kg`,
      icon: BarChart3,
      color: 'bg-indigo-500',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      change: `${stats.averageCatchesPerCompetitor} prises/compétiteur`,
      changeType: 'info'
    },
    {
      title: 'Plus Grosse Prise',
      value: `${stats.biggestCatch} kg`,
      icon: Trophy,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      change: data.catches.find(c => c.weight === parseFloat(stats.biggestCatch))?.fishType || 'N/A',
      changeType: 'info'
    },
    {
      title: 'Leader Actuel',
      value: stats.leadingCompetitor,
      icon: TrendingUp,
      color: 'bg-red-500',
      textColor: 'text-red-600',
      bgColor: 'bg-red-50',
      change: data.competitors[0] ? `Boîte #${data.competitors[0].boxNumber}` : 'N/A',
      changeType: 'info'
    },
    {
      title: 'Poids Total',
      value: `${stats.totalWeight} kg`,
      icon: Activity,
      color: 'bg-teal-500',
      textColor: 'text-teal-600',
      bgColor: 'bg-teal-50',
      change: `${data.competitors.length} participants`,
      changeType: 'info'
    }
  ];

  const getChangeColor = (type: string) => {
    switch (type) {
      case 'increase': return 'text-green-600';
      case 'decrease': return 'text-red-600';
      case 'stable': return 'text-gray-600';
      default: return 'text-blue-600';
    }
  };

  if (error) {
    return (
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="text-red-600 mb-4">Erreur de chargement des statistiques</div>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Statistiques en Temps Réel
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Suivez l'évolution de la compétition avec des données mises à jour en continu
          </p>
          
          {isLive && data.lastSync && (
            <div className="mt-4 inline-flex items-center space-x-2 bg-red-100 text-red-800 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">
                Dernière mise à jour: {data.lastSync.toLocaleTimeString('fr-FR')}
              </span>
            </div>
          )}
        </div>

        {/* Stats grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Chargement des statistiques...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</p>
                      <div className="flex items-center space-x-1">
                        <span className={`text-xs font-medium ${getChangeColor(stat.changeType)}`}>
                          {stat.change}
                        </span>
                        {stat.changeType === 'increase' && (
                          <TrendingUp className="h-3 w-3 text-green-600" />
                        )}
                      </div>
                    </div>
                    <div className={`${stat.bgColor} rounded-lg p-3`}>
                      <Icon className={`h-6 w-6 ${stat.textColor}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Additional info */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations de la Compétition</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Horaires</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Début: 06:00</li>
                <li>• Fin: 18:00</li>
                <li>• Pesée: 17:30 - 18:00</li>
                <li>• Résultats: 18:30</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Espèces Autorisées</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Bar (Loup)</li>
                <li>• Dorade</li>
                <li>• Rouget</li>
                <li>• Sar</li>
                <li>• Pageot</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Règlement</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Pêche du bord uniquement</li>
                <li>• Pesée obligatoire</li>
                <li>• Remise à l'eau immédiate</li>
                <li>• 5 secteurs délimités</li>
              </ul>
            </div>
          </div>
          
          {data.competition && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="font-medium text-gray-900 mb-2">Statut de la Compétition</h4>
              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  data.competition.status === 'active' ? 'bg-green-100 text-green-800' :
                  data.competition.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                  data.competition.status === 'finished' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {data.competition.status === 'active' ? 'En cours' :
                   data.competition.status === 'paused' ? 'En pause' :
                   data.competition.status === 'finished' ? 'Terminée' : 'À venir'}
                </span>
                <span className="text-sm text-gray-600">
                  {data.competition.location}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}