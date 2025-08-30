'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  collection, 
  getDocs, 
  onSnapshot, 
  doc, 
  setDoc, 
  updateDoc, 
  addDoc, 
  query, 
  orderBy, 
  where,
  deleteDoc 
} from 'firebase/firestore';
import { useFirebase } from './FirebaseProvider';

interface Competitor {
  id: string;
  boxNumber: string;
  fullName: string;
  registrationNumber: string;
  sector: number;
  totalWeight: number;
  fishCount: number;
  biggestFish: number;
  lastCatch: Date | null;
  position: number;
  email?: string;
  phone?: string;
  club?: string;
  category?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Catch {
  id: string;
  competitorId: string;
  competitorName: string;
  boxNumber: string;
  fishType: string;
  weight: number;
  length?: number;
  sector: number;
  timestamp: Date;
  judgeId?: string;
  validated: boolean;
  photos?: string[];
}

interface Judge {
  id: string;
  fullName: string;
  sector: number;
  email: string;
  phone: string;
  role: 'head_judge' | 'sector_judge' | 'assistant';
  isActive: boolean;
  createdAt: Date;
}

interface Competition {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  location: string;
  status: 'upcoming' | 'active' | 'paused' | 'finished';
  totalSectors: number;
  maxCompetitors: number;
  rules: string[];
  prizes: any[];
  createdAt: Date;
  updatedAt: Date;
}

interface SyncData {
  competitors: Competitor[];
  catches: Catch[];
  judges: Judge[];
  competition: Competition | null;
  rankings: any[];
  lastSync: Date | null;
}

interface FirestoreSyncContextType {
  data: SyncData;
  isLoading: boolean;
  error: string | null;
  syncData: () => Promise<void>;
  addCompetitor: (competitor: Omit<Competitor, 'id' | 'createdAt' | 'updatedAt'>) => Promise<string>;
  updateCompetitor: (id: string, updates: Partial<Competitor>) => Promise<void>;
  deleteCompetitor: (id: string) => Promise<void>;
  addCatch: (catchData: Omit<Catch, 'id' | 'timestamp'>) => Promise<string>;
  updateCatch: (id: string, updates: Partial<Catch>) => Promise<void>;
  deleteCatch: (id: string) => Promise<void>;
  addJudge: (judge: Omit<Judge, 'id' | 'createdAt'>) => Promise<string>;
  updateJudge: (id: string, updates: Partial<Judge>) => Promise<void>;
  updateCompetition: (updates: Partial<Competition>) => Promise<void>;
  getCompetitorByBoxNumber: (boxNumber: string) => Competitor | null;
  getCompetitorsBySector: (sector: number) => Competitor[];
  getCatchesByCompetitor: (competitorId: string) => Catch[];
}

const FirestoreSyncContext = createContext<FirestoreSyncContextType | undefined>(undefined);

export const useFirestoreSync = () => {
  const context = useContext(FirestoreSyncContext);
  if (!context) {
    throw new Error('useFirestoreSync must be used within a FirestoreSyncProvider');
  }
  return context;
};

export function FirestoreSyncProvider({ children }: { children: React.ReactNode }) {
  const { db, isInitialized } = useFirebase();
  const [data, setData] = useState<SyncData>({
    competitors: [],
    catches: [],
    judges: [],
    competition: null,
    rankings: [],
    lastSync: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const syncData = async () => {
    if (!db || !isInitialized) return;

    setIsLoading(true);
    setError(null);

    try {
      // Fetch competitors from Firestore
      const competitorsRef = collection(db, 'competitors');
      const competitorsSnapshot = await getDocs(query(competitorsRef, orderBy('totalWeight', 'desc')));
      const competitors = competitorsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        lastCatch: doc.data().lastCatch?.toDate() || null,
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
      })) as Competitor[];

      // Fetch catches from Firestore
      const catchesRef = collection(db, 'catches');
      const catchesSnapshot = await getDocs(query(catchesRef, orderBy('timestamp', 'desc')));
      const catches = catchesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date(),
      })) as Catch[];

      // Fetch judges from Firestore
      const judgesRef = collection(db, 'judges');
      const judgesSnapshot = await getDocs(judgesRef);
      const judges = judgesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
      })) as Judge[];

      // Fetch competition info
      const competitionRef = doc(db, 'competition', 'current');
      const competitionSnapshot = await getDocs(collection(db, 'competition'));
      let competition = null;
      if (!competitionSnapshot.empty) {
        const competitionDoc = competitionSnapshot.docs[0];
        competition = {
          id: competitionDoc.id,
          ...competitionDoc.data(),
          startDate: competitionDoc.data().startDate?.toDate() || new Date(),
          endDate: competitionDoc.data().endDate?.toDate() || new Date(),
          createdAt: competitionDoc.data().createdAt?.toDate() || new Date(),
          updatedAt: competitionDoc.data().updatedAt?.toDate() || new Date(),
        } as Competition;
      }

      // Calculate rankings
      const rankings = competitors.map((competitor, index) => ({
        ...competitor,
        position: index + 1,
      }));
      
      setData({
        competitors,
        catches,
        judges,
        competition,
        rankings,
        lastSync: new Date(),
      });
    } catch (err) {
      console.error('Firestore sync error:', err);
      setError(err instanceof Error ? err.message : 'Sync failed');
    } finally {
      setIsLoading(false);
    }
  };

  const addCompetitor = async (competitorData: Omit<Competitor, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
    if (!db) throw new Error('Database not initialized');
    
    const now = new Date();
    const docRef = await addDoc(collection(db, 'competitors'), {
      ...competitorData,
      createdAt: now,
      updatedAt: now,
    });
    
    return docRef.id;
  };

  const updateCompetitor = async (id: string, updates: Partial<Competitor>): Promise<void> => {
    if (!db) throw new Error('Database not initialized');
    
    await updateDoc(doc(db, 'competitors', id), {
      ...updates,
      updatedAt: new Date(),
    });
  };

  const deleteCompetitor = async (id: string): Promise<void> => {
    if (!db) throw new Error('Database not initialized');
    
    await deleteDoc(doc(db, 'competitors', id));
  };

  const addCatch = async (catchData: Omit<Catch, 'id' | 'timestamp'>): Promise<string> => {
    if (!db) throw new Error('Database not initialized');
    
    const docRef = await addDoc(collection(db, 'catches'), {
      ...catchData,
      timestamp: new Date(),
    });
    
    // Update competitor's total weight and fish count
    const competitor = data.competitors.find(c => c.id === catchData.competitorId);
    if (competitor) {
      await updateCompetitor(catchData.competitorId, {
        totalWeight: competitor.totalWeight + catchData.weight,
        fishCount: competitor.fishCount + 1,
        biggestFish: Math.max(competitor.biggestFish, catchData.weight),
        lastCatch: new Date(),
      });
    }
    
    return docRef.id;
  };

  const updateCatch = async (id: string, updates: Partial<Catch>): Promise<void> => {
    if (!db) throw new Error('Database not initialized');
    
    await updateDoc(doc(db, 'catches', id), updates);
  };

  const deleteCatch = async (id: string): Promise<void> => {
    if (!db) throw new Error('Database not initialized');
    
    await deleteDoc(doc(db, 'catches', id));
  };

  const addJudge = async (judgeData: Omit<Judge, 'id' | 'createdAt'>): Promise<string> => {
    if (!db) throw new Error('Database not initialized');
    
    const docRef = await addDoc(collection(db, 'judges'), {
      ...judgeData,
      createdAt: new Date(),
    });
    
    return docRef.id;
  };

  const updateJudge = async (id: string, updates: Partial<Judge>): Promise<void> => {
    if (!db) throw new Error('Database not initialized');
    
    await updateDoc(doc(db, 'judges', id), updates);
  };

  const updateCompetition = async (updates: Partial<Competition>): Promise<void> => {
    if (!db) throw new Error('Database not initialized');
    
    const competitionRef = doc(db, 'competition', 'current');
    await setDoc(competitionRef, {
      ...updates,
      updatedAt: new Date(),
    }, { merge: true });
  };

  const getCompetitorByBoxNumber = (boxNumber: string): Competitor | null => {
    return data.competitors.find(c => c.boxNumber === boxNumber) || null;
  };

  const getCompetitorsBySector = (sector: number): Competitor[] => {
    return data.competitors.filter(c => c.sector === sector);
  };

  const getCatchesByCompetitor = (competitorId: string): Catch[] => {
    return data.catches.filter(c => c.competitorId === competitorId);
  };

  useEffect(() => {
    if (isInitialized && db) {
      syncData();
      
      // Set up real-time listeners
      const unsubscribeCompetitors = onSnapshot(
        query(collection(db, 'competitors'), orderBy('totalWeight', 'desc')),
        (snapshot) => {
          const competitors = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            lastCatch: doc.data().lastCatch?.toDate() || null,
            createdAt: doc.data().createdAt?.toDate() || new Date(),
            updatedAt: doc.data().updatedAt?.toDate() || new Date(),
          })) as Competitor[];
          
          setData(prev => ({ 
            ...prev, 
            competitors, 
            rankings: competitors.map((competitor, index) => ({
              ...competitor,
              position: index + 1,
            })),
            lastSync: new Date() 
          }));
        },
        (error) => {
          console.error('Competitors listener error:', error);
          setError(error.message);
        }
      );

      const unsubscribeCatches = onSnapshot(
        query(collection(db, 'catches'), orderBy('timestamp', 'desc')),
        (snapshot) => {
          const catches = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            timestamp: doc.data().timestamp?.toDate() || new Date(),
          })) as Catch[];
          
          setData(prev => ({ ...prev, catches, lastSync: new Date() }));
        },
        (error) => {
          console.error('Catches listener error:', error);
          setError(error.message);
        }
      );

      const unsubscribeJudges = onSnapshot(
        collection(db, 'judges'),
        (snapshot) => {
          const judges = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
          })) as Judge[];
          
          setData(prev => ({ ...prev, judges, lastSync: new Date() }));
        },
        (error) => {
          console.error('Judges listener error:', error);
          setError(error.message);
        }
      );

      const unsubscribeCompetition = onSnapshot(
        collection(db, 'competition'),
        (snapshot) => {
          let competition = null;
          if (!snapshot.empty) {
            const competitionDoc = snapshot.docs[0];
            competition = {
              id: competitionDoc.id,
              ...competitionDoc.data(),
              startDate: competitionDoc.data().startDate?.toDate() || new Date(),
              endDate: competitionDoc.data().endDate?.toDate() || new Date(),
              createdAt: competitionDoc.data().createdAt?.toDate() || new Date(),
              updatedAt: competitionDoc.data().updatedAt?.toDate() || new Date(),
            } as Competition;
          }
          
          setData(prev => ({ ...prev, competition, lastSync: new Date() }));
        },
        (error) => {
          console.error('Competition listener error:', error);
          setError(error.message);
        }
      );

      return () => {
        unsubscribeCompetitors();
        unsubscribeCatches();
        unsubscribeJudges();
        unsubscribeCompetition();
      };
    }
  }, [isInitialized, db]);

  return (
    <FirestoreSyncContext.Provider value={{ 
      data, 
      isLoading, 
      error, 
      syncData,
      addCompetitor,
      updateCompetitor,
      deleteCompetitor,
      addCatch,
      updateCatch,
      deleteCatch,
      addJudge,
      updateJudge,
      updateCompetition,
      getCompetitorByBoxNumber,
      getCompetitorsBySector,
      getCatchesByCompetitor,
    }}>
      {children}
    </FirestoreSyncContext.Provider>
  );
}