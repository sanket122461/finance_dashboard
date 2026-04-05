import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Transaction, UserRole, FinanceContextType } from '../types/finance';
import { generateMockTransactions } from '../utils/mockData';

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
};

interface FinanceProviderProps {
  children: ReactNode;
}

export const FinanceProvider: React.FC<FinanceProviderProps> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const stored = localStorage.getItem('financeTransactions');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockTransactions();
      }
    }
    return generateMockTransactions();
  });

  const [role, setRole] = useState<UserRole>(() => {
    const stored = localStorage.getItem('userRole');
    return (stored as UserRole) || 'viewer';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem('darkMode');
    return stored ? JSON.parse(stored) : false;
  });

  // Persist transactions
  useEffect(() => {
    localStorage.setItem('financeTransactions', JSON.stringify(transactions));
  }, [transactions]);

  // Persist role
  useEffect(() => {
    localStorage.setItem('userRole', role);
  }, [role]);

  // Persist dark mode
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `txn_${Date.now()}`
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions(prev =>
      prev.map(txn => (txn.id === id ? { ...txn, ...updates } : txn))
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(txn => txn.id !== id));
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        role,
        darkMode,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        setRole,
        toggleDarkMode
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
