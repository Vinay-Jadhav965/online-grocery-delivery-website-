import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type LoyaltyContextType = {
  points: number;
  addPoints: (amount: number) => void;
  redeemPoints: (amount: number) => boolean;
};

const LoyaltyContext = createContext<LoyaltyContextType | undefined>(undefined);

export function LoyaltyProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState<number>(() => {
    const saved = localStorage.getItem('loyaltyPoints');
    return saved ? parseInt(saved, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem('loyaltyPoints', points.toString());
  }, [points]);

  const addPoints = (amount: number) => {
    setPoints((prev) => prev + amount);
  };

  const redeemPoints = (amount: number): boolean => {
    if (points >= amount) {
      setPoints((prev) => prev - amount);
      return true;
    }
    return false;
  };

  return (
    <LoyaltyContext.Provider value={{ points, addPoints, redeemPoints }}>
      {children}
    </LoyaltyContext.Provider>
  );
}

export function useLoyalty() {
  const context = useContext(LoyaltyContext);
  if (!context) {
    throw new Error('useLoyalty must be used within LoyaltyProvider');
  }
  return context;
}
