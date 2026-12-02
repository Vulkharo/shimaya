import { createContext, useContext, useState } from 'react';
import { useReservas } from '../hooks/useReservas';

const ReservasContext = createContext(null);

export function ReservasProvider({ children }) {
  const reservasState = useReservas();
  const [isAdmin, setIsAdmin] = useState(false);

  const toggleRol = () => setIsAdmin((prev) => !prev);

  return (
    <ReservasContext.Provider value={{ ...reservasState, isAdmin, setIsAdmin, toggleRol }}>
      {children}
    </ReservasContext.Provider>
  );
}

export function useReservasContext() {
  const ctx = useContext(ReservasContext);
  if (!ctx) {
    throw new Error('useReservasContext debe usarse dentro de ReservasProvider');
  }
  return ctx;
}