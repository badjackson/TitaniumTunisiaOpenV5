'use client';

import React, { createContext, useContext, useState } from 'react';

type Language = 'fr' | 'en' | 'es' | 'it';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    'competition.title': 'Championnat Régional de Pêche 2025',
    'competition.description': 'Suivez en direct la compétition',
    'rankings.title': 'Classement en Direct',
    'stats.title': 'Statistiques en Temps Réel',
    'live.stream': 'Diffusion en Direct',
    'sectors.map': 'Carte des Secteurs',
    'sponsors.title': 'Nos Partenaires',
  },
  en: {
    'competition.title': 'Regional Fishing Championship 2025',
    'competition.description': 'Follow the competition live',
    'rankings.title': 'Live Rankings',
    'stats.title': 'Real-Time Statistics',
    'live.stream': 'Live Stream',
    'sectors.map': 'Sectors Map',
    'sponsors.title': 'Our Partners',
  },
  es: {
    'competition.title': 'Campeonato Regional de Pesca 2025',
    'competition.description': 'Sigue la competición en vivo',
    'rankings.title': 'Clasificación en Vivo',
    'stats.title': 'Estadísticas en Tiempo Real',
    'live.stream': 'Transmisión en Vivo',
    'sectors.map': 'Mapa de Sectores',
    'sponsors.title': 'Nuestros Socios',
  },
  it: {
    'competition.title': 'Campionato Regionale di Pesca 2025',
    'competition.description': 'Segui la competizione dal vivo',
    'rankings.title': 'Classifiche dal Vivo',
    'stats.title': 'Statistiche in Tempo Reale',
    'live.stream': 'Streaming dal Vivo',
    'sectors.map': 'Mappa dei Settori',
    'sponsors.title': 'I Nostri Partner',
  },
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[Language]] || key;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
}