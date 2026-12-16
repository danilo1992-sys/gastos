import { supabase } from '../lib/supabase';
import type {
  Category,
  NewTransactionInput,
  Transaction,
} from '../type/database';

export const transactionsService = {
  async getAll(): Promise<Transaction[]> {
    const { data, error } = await supabase
      .from('transactions')
      .select('*, categories(name, color, icon)')
      .order('transaction_date', { ascending: false });
    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []) as Transaction[];
  },

  async getCategories(): Promise<Category[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw new Error(error.message);
    return data as Category[];
  },
  async create(payload: NewTransactionInput): Promise<Transaction> {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) throw new Error('Usuario no autenticado');

    const { data, error } = await supabase
      .from('transactions')
      .insert([{ ...payload, user_id: user.id }])
      .select('*, categories(name, color, icon)')
      .single();

    if (error) throw new Error(error.message);
    return data as Transaction;
  },

  async remove(id: string): Promise<void> {
    const { error } = await supabase.from('transactions').delete().eq('id', id);

    if (error) throw new Error(error.message);
  },
};
