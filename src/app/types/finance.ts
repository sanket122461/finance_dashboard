export type TransactionType = 'income' | 'expense';

export type TransactionCategory = 
  | 'Salary'
  | 'Freelance'
  | 'Investment'
  | 'Groceries'
  | 'Dining'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Healthcare'
  | 'Bills'
  | 'Education'
  | 'Other';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
  description: string;
}

export type UserRole = 'viewer' | 'admin';

export interface FinanceContextType {
  transactions: Transaction[];
  role: UserRole;
  darkMode: boolean;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setRole: (role: UserRole) => void;
  toggleDarkMode: () => void;
}
