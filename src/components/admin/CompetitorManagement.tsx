'use client';

import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, Filter, User, MapPin, Trophy, Save, X } from 'lucide-react';
import { useFirestoreSync } from '@/components/providers/FirestoreSyncProvider';

interface CompetitorForm {
  boxNumber: string;
  fullName: string;
  registrationNumber: string;
  sector: number;
  email: string;
  phone: string;
  club: string;
  category: string;
}

export default function CompetitorManagement() {
  const { 
    data, 
    isLoading, 
    error, 
    addCompetitor, 
    updateCompetitor, 
    deleteCompetitor,
    getCompetitorByBoxNumber,
    getCompetitorsBySector 
  } = useFirestoreSync();
  
  const [isAddingCompetitor, setIsAddingCompetitor] = useState(false);
  const [editingCompetitor, setEditingCompetitor] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSector, setFilterSector] = useState<number | 'all'>('all');
  const [formData, setFormData] = useState<CompetitorForm>({
    boxNumber: '',
    fullName: '',
    registrationNumber: '',
    sector: 1,
    email: '',
    phone: '',
    club: '',
    category: 'senior'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingCompetitor) {
        await updateCompetitor(editingCompetitor, {
          ...formData,
          updatedAt: new Date()
        });
        setEditingCompetitor(null);
      } else {
        // Check if box number already exists
        const existingCompetitor = getCompetitorByBoxNumber(formData.boxNumber);
        if (existingCompetitor) {
          alert('Ce numéro de boîte est déjà utilisé');
          return;
        }
        
        await addCompetitor({
          ...formData,
          totalWeight: 0,
          fishCount: 0,
          biggestFish: 0,
          lastCatch: null,
          position: data.competitors.length + 1
        });
        setIsAddingCompetitor(false);
      }
      
      // Reset form
      setFormData({
        boxNumber: '',
        fullName: '',
        registrationNumber: '',
        sector: 1,
        email: '',
        phone: '',
        club: '',
        category: 'senior'
      });
    } catch (err) {
      console.error('Error saving competitor:', err);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleEdit = (competitor: any) => {
    setFormData({
      boxNumber: competitor.boxNumber,
      fullName: competitor.fullName,
      registrationNumber: competitor.registrationNumber,
      sector: competitor.sector,
      email: competitor.email || '',
      phone: competitor.phone || '',
      club: competitor.club || '',
      category: competitor.category || 'senior'
    });
    setEditingCompetitor(competitor.id);
    setIsAddingCompetitor(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${name} ?`)) {
      try {
        await deleteCompetitor(id);
      } catch (err) {
        console.error('Error deleting competitor:', err);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const filteredCompetitors = data.competitors.filter(competitor => {
    const matchesSearch = competitor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         competitor.boxNumber.includes(searchTerm) ||
                         competitor.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = filterSector === 'all' || competitor.sector === filterSector;
    return matchesSearch && matchesSector;
  });

  if (error) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">Erreur de chargement</div>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Compétiteurs</h1>
          <p className="text-gray-600">Gérez les inscriptions et informations des participants</p>
        </div>
        <button
          onClick={() => setIsAddingCompetitor(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Ajouter Compétiteur</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par nom, boîte ou numéro..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filterSector}
              onChange={(e) => setFilterSector(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Tous les secteurs</option>
              {[1, 2, 3, 4, 5].map(sector => (
                <option key={sector} value={sector}>Secteur {sector}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Add/Edit Form */}
      {isAddingCompetitor && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">
            {editingCompetitor ? 'Modifier le Compétiteur' : 'Ajouter un Compétiteur'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Numéro de Boîte *
              </label>
              <input
                type="text"
                required
                value={formData.boxNumber}
                onChange={(e) => setFormData({...formData, boxNumber: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: B001"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom Complet *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Prénom Nom"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Numéro d'Inscription *
              </label>
              <input
                type="text"
                required
                value={formData.registrationNumber}
                onChange={(e) => setFormData({...formData, registrationNumber: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: C001"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Secteur *
              </label>
              <select
                required
                value={formData.sector}
                onChange={(e) => setFormData({...formData, sector: parseInt(e.target.value)})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {[1, 2, 3, 4, 5].map(sector => (
                  <option key={sector} value={sector}>Secteur {sector}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="email@example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Téléphone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="06 XX XX XX XX"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Club
              </label>
              <input
                type="text"
                value={formData.club}
                onChange={(e) => setFormData({...formData, club: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nom du club"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Catégorie
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="senior">Senior</option>
                <option value="junior">Junior</option>
                <option value="veteran">Vétéran</option>
                <option value="femme">Femme</option>
              </select>
            </div>
            
            <div className="md:col-span-2 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  setIsAddingCompetitor(false);
                  setEditingCompetitor(null);
                  setFormData({
                    boxNumber: '',
                    fullName: '',
                    registrationNumber: '',
                    sector: 1,
                    email: '',
                    phone: '',
                    club: '',
                    category: 'senior'
                  });
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2"
              >
                <X className="h-4 w-4" />
                <span>Annuler</span>
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>{editingCompetitor ? 'Modifier' : 'Ajouter'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Competitors list */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Liste des Compétiteurs ({filteredCompetitors.length})
          </h2>
        </div>
        
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Chargement...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Boîte
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Compétiteur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Secteur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCompetitors.map((competitor) => (
                  <tr key={competitor.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                          #{competitor.boxNumber}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{competitor.fullName}</div>
                          <div className="text-sm text-gray-500">#{competitor.registrationNumber}</div>
                          {competitor.club && (
                            <div className="text-xs text-gray-400">{competitor.club}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-900">Secteur {competitor.sector}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div className="flex items-center space-x-4">
                          <span className="font-semibold">{competitor.totalWeight.toFixed(2)} kg</span>
                          <span className="text-gray-500">{competitor.fishCount} poissons</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Position: #{competitor.position}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div>
                        {competitor.email && <div>{competitor.email}</div>}
                        {competitor.phone && <div>{competitor.phone}</div>}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(competitor)}
                          className="text-blue-600 hover:text-blue-900 p-1"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(competitor.id, competitor.fullName)}
                          className="text-red-600 hover:text-red-900 p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredCompetitors.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Aucun compétiteur trouvé</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Summary by sector */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-4">
        {[1, 2, 3, 4, 5].map(sector => {
          const sectorCompetitors = getCompetitorsBySector(sector);
          return (
            <div key={sector} className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">Secteur {sector}</h3>
                <MapPin className="h-4 w-4 text-gray-400" />
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {sectorCompetitors.length}
              </div>
              <div className="text-sm text-gray-600">compétiteurs</div>
              <div className="text-xs text-gray-500 mt-2">
                {sectorCompetitors.reduce((sum, c) => sum + c.fishCount, 0)} prises totales
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}