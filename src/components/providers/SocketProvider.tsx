'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface SocketContextType {
  isConnected: boolean;
  lastUpdate: Date | null;
  emit: (event: string, data: any) => void;
  on: (event: string, callback: (data: any) => void) => void;
  off: (event: string, callback: (data: any) => void) => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [eventListeners, setEventListeners] = useState<Map<string, Set<(data: any) => void>>>(new Map());

  useEffect(() => {
    // Simulate WebSocket connection
    const connectSocket = () => {
      setIsConnected(true);
      setLastUpdate(new Date());
      
      // Simulate periodic updates
      const interval = setInterval(() => {
        setLastUpdate(new Date());
        
        // Emit mock events
        const events = ['ranking-update', 'new-catch', 'competitor-update'];
        const randomEvent = events[Math.floor(Math.random() * events.length)];
        
        const listeners = eventListeners.get(randomEvent);
        if (listeners) {
          listeners.forEach(callback => {
            callback({
              timestamp: new Date(),
              data: { mock: true }
            });
          });
        }
      }, 30000);

      return () => {
        clearInterval(interval);
        setIsConnected(false);
      };
    };

    const cleanup = connectSocket();
    return cleanup;
  }, [eventListeners]);

  const emit = (event: string, data: any) => {
    console.log(`Emitting ${event}:`, data);
  };

  const on = (event: string, callback: (data: any) => void) => {
    setEventListeners(prev => {
      const newMap = new Map(prev);
      if (!newMap.has(event)) {
        newMap.set(event, new Set());
      }
      newMap.get(event)!.add(callback);
      return newMap;
    });
  };

  const off = (event: string, callback: (data: any) => void) => {
    setEventListeners(prev => {
      const newMap = new Map(prev);
      const listeners = newMap.get(event);
      if (listeners) {
        listeners.delete(callback);
        if (listeners.size === 0) {
          newMap.delete(event);
        }
      }
      return newMap;
    });
  };

  return (
    <SocketContext.Provider value={{ isConnected, lastUpdate, emit, on, off }}>
      {children}
    </SocketContext.Provider>
  );
}