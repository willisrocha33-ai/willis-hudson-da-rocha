
export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum Category {
  HOUSING = 'Moradia',
  RENT = 'Aluguel',
  FOOD = 'Alimentação',
  UTILITIES_POWER = 'Energia Elétrica',
  UTILITIES_WATER = 'Água e Saneamento',
  INTERNET = 'Internet/TV',
  TRANSPORT = 'Transporte',
  EDUCATION = 'Educação',
  HEALTH = 'Saúde',
  ENTERTAINMENT = 'Lazer',
  SHOPPING = 'Compras',
  SALARY = 'Salário',
  INVESTMENT = 'Investimento',
  OTHER = 'Outros'
}

export interface CreditCard {
  id: string;
  name: string;
  lastFourDigits: string;
  limit: number;
  currentBalance: number;
  brand: 'Visa' | 'Mastercard' | 'Amex' | 'Other';
  expiryDate: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  description: string;
  date: string;
  cardId?: string; // Optional: associated with a credit card
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success';
  timestamp: string;
  read: boolean;
}
