'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

const firebaseConfig = {
  apiKey: "AIzaSyAb72OZaFpAZPTcnyYbXE4uYAP03s3QHI0",
  authDomain: "titanium-f7b50.firebaseapp.com",
  projectId: "titanium-f7b50",
  storageBucket: "titanium-f7b50.firebasestorage.app",
  messagingSenderId: "30259124231",
  appId: "1:30259124231:web:ebaad04109b0400f9af2a2",
  measurementId: "G-2HN2C21SLD"
};

interface FirebaseContextType {
  app: any | null;
  db: any | null;
  auth: any | null;
  isInitialized: boolean;
}

const FirebaseContext = createContext<FirebaseContextType>({
  app: null,
  db: null,
  auth: null,
  isInitialized: false,
});

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [firebaseServices, setFirebaseServices] = useState<FirebaseContextType>({
    app: null,
    db: null,
    auth: null,
    isInitialized: false,
  });

  useEffect(() => {
    try {
      const { initializeApp } = require('firebase/app');
      const { getFirestore } = require('firebase/firestore');
      const { getAuth } = require('firebase/auth');
      
      const app = initializeApp(firebaseConfig);
      const db = getFirestore(app);
      const auth = getAuth(app);

      setFirebaseServices({
        app,
        db,
        auth,
        isInitialized: true,
      });
    } catch (error) {
      console.error('Firebase initialization error:', error);
    }
  }, []);

  return (
    <FirebaseContext.Provider value={firebaseServices}>
      {children}
    </FirebaseContext.Provider>
  );
}