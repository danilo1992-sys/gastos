export type TransactionType = 'income' | 'expense';
export type PaymentStatus = 'paid' | 'pending';

export interface Category {
  id: string;
  user_id: string;
  name: string;
  type: TransactionType;
  color: string;
  icon: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  category_id: string | null;
  amount: number;
  type: TransactionType;
  description: string | null;
  transaction_date: string;
  payment_status?: PaymentStatus | null;
  categories?: Pick<Category, 'name' | 'color' | 'icon'> | null;
}

export interface NewTransactionInput {
  category_id: string | null;
  amount: number;
  type: TransactionType;
  description: string;
  transaction_date: string;
  payment_status?: PaymentStatus;
}
