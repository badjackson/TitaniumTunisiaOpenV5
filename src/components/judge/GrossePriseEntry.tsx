'use client';

import React, { useState } from 'react';
import { Fish, Scale, Camera, Save, Search, User, MapPin, Clock } from 'lucide-react';
import { useFirestoreSync } from '@/components/providers/FirestoreSyncProvider';

interface CatchForm {
  competitorId: string;
  fishType: string;
  weight: number;
  length: number;
  sector: number;
  validated: boolean;
  photos: string[];
}

export default function GrossePriseEntry() {
  const { 
    data, 
    isLoading, 
    addCatch, 
    getCompetitorByBoxNumber,
    getCatchesByCompetitor 
  } = useFirestoreSync();
  
  const [searchBoxNumber, setSearchBoxNumber] = useState('');
  const [selectedCompetitor, setSelectedCompetitor] = useState<any>(null);
  const [formData, setFormData] = useState<CatchForm>({
    competitorId: '',
    fishType: '',
    weight: 0,
    length: 0,
    sector: 1,
    validated: false,
    photos: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fishTypes = [
    'Bar (Loup)',
    'Dorade',
    'Rouget',
    'Sar',
    'Pageot',
    'Daurade',
    'Loup',
    'Autre'
  ];

  const handleSearchCompetitor = () => {
    if (!searchBoxNumber.trim()) return;
    
    const competitor = getCompetitorByBoxNumber(searchBoxNumber.trim());
    if (competitor) {
      setSelectedCompetitor(competitor);
      setFormData(prev => ({
        ...prev,
        competitorId: competitor.id,
        sector: competitor.sector
      }));
    } else {
      alert('Compétiteur non trouvé avec ce numéro de boîte');
      setSelectedCompetitor(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCompetitor) {
      alert('Veuillez sélectionner un compétiteur');
      return;
    }

    if (formData.weight <= 0) {
      alert('Le poids doit être supérieur à 0');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await addCatch({
        competitorId: formData.competitorId,
        competitorName: selectedCompetitor.fullName,
        boxNumber: selectedCompetitor.boxNumber,
        fishType: formData.fishType,
        weight: formData.weight,
        length: formData.length > 0 ? formData.length : undefined,
        sector: formData.sector,
        validated: formData.validated,
        photos: formData.photos,
      });
      
      // Reset form
      setFormData({
        competitorId: '',
        fishType: '',
        weight: 0,
        length: 0,
        sector: 1,
        validated: false,
        photos: []
      });
      setSelectedCompetitor(null);
      setSearchBoxNumber('');
      
      alert('Prise enregistrée avec succès !');
    } catch (err) {
      console.error('Error adding catch:', err);
      alert('Erreur lors de l\'enregistrement');
    } finally {
      setIsSubmitting(false);
    }
  };

  const competitorCatches = selectedCompetitor ? getCatchesByCompetitor(selectedCompetitor.id) : [];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Enregistrement des Prises</h1>
        <p className="text-gray-600">Saisissez les prises des compétiteurs en temps réel</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search competitor */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Rechercher Compétiteur
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Numéro de Boîte
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={searchBoxNumber}
                    onChange={(e) => setSearchBoxNumber(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearchCompetitor()}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: B001"
                  />
                  <button
                    onClick={handleSearchCompetitor}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              {selectedCompetitor && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <User className="h-4 w-4 text-blue-600" />
                    <span className="font-semibold text-blue-900">{selectedCompetitor.fullName}</span>
                  </div>
                  <div className="text-sm text-blue-700 space-y-1">
                    <div>Boîte: #{selectedCompetitor.boxNumber}</div>
                    <div>Inscription: #{selectedCompetitor.registrationNumber}</div>
                    <div className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      Secteur {selectedCompetitor.sector}
                    </div>
                    <div>Club: {selectedCompetitor.club || 'Non renseigné'}</div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-blue-200">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-lg font-bold text-blue-900">{selectedCompetitor.totalWeight.toFixed(2)}</div>
                        <div className="text-xs text-blue-600">kg total</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-blue-900">{selectedCompetitor.fishCount}</div>
                        <div className="text-xs text-blue-600">poissons</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-blue-900">#{selectedCompetitor.position}</div>
                        <div className="text-xs text-blue-600">position</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Catch entry form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Nouvelle Prise
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type de Poisson *
                  </label>
                  <select
                    required
                    value={formData.fishType}
                    onChange={(e) => setFormData({...formData, fishType: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Sélectionner...</option>
                    {fishTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Poids (kg) *
                  </label>
                  <div className="relative">
                    <Scale className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      value={formData.weight || ''}
                      onChange={(e) => setFormData({...formData, weight: parseFloat(e.target.value) || 0})}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0.00"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Longueur (cm)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.length || ''}
                    onChange={(e) => setFormData({...formData, length: parseInt(e.target.value) || 0})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Optionnel"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Secteur
                  </label>
                  <select
                    value={formData.sector}
                    onChange={(e) => setFormData({...formData, sector: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5].map(sector => (
                      <option key={sector} value={sector}>Secteur {sector}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="validated"
                  checked={formData.validated}
                  onChange={(e) => setFormData({...formData, validated: e.target.checked})}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="validated" className="text-sm text-gray-700">
                  Prise validée par le juge
                </label>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2"
                >
                  <Camera className="h-4 w-4" />
                  <span>Ajouter Photo</span>
                </button>
                <button
                  type="submit"
                  disabled={!selectedCompetitor || isSubmitting}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>{isSubmitting ? 'Enregistrement...' : 'Enregistrer Prise'}</span>
                </button>
              </div>
            </form>
          </div>
          
          {/* Recent catches for selected competitor */}
          {selectedCompetitor && competitorCatches.length > 0 && (
            <div className="mt-6 bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Prises Récentes - {selectedCompetitor.fullName}
              </h3>
              <div className="space-y-3">
                {competitorCatches.slice(0, 5).map((catch) => (
                  <div key={catch.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Fish className="h-4 w-4 text-blue-600" />
                      <div>
                        <div className="font-medium text-gray-900">{catch.fishType}</div>
                        <div className="text-sm text-gray-600">
                          {catch.weight.toFixed(2)} kg
                          {catch.length && ` • ${catch.length} cm`}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Clock className="h-3 w-3" />
                        <span>{catch.timestamp.toLocaleTimeString('fr-FR')}</span>
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full mt-1 ${
                        catch.validated 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {catch.validated ? 'Validée' : 'En attente'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}