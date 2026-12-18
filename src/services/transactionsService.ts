import { supabase } from '../lib/supabase';
import type {
  Category,
  NewTransactionInput,
  Transaction,
} from '../type/database';

let authenticationPromise: ReturnType<
  typeof supabase.auth.signInAnonymously
> | null = null;

async function ensureAuthenticated() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) return user;

  authenticationPromise ??= supabase.auth
    .signInAnonymously()
    .then(({ data, error }) => {
      if (error || !data.user) {
        throw new Error(
          'No se pudo iniciar la sesión. Habilitá Anonymous Sign-Ins en Supabase.',
        );
      }

      return data.user;
    });

  try {
    return await authenticationPromise;
  } finally {
    authenticationPromise = null;
  }
}

export const transactionsService = {
  async getAll(): Promise<Transaction[]> {
    await ensureAuthenticated();

    const { data, error } = await supabase
      .from('transactions')
      .select('*, categories(name, color, icon)')
      .order('transaction_date', { ascending: false });
    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []) as Transaction[];
  },

  async getMonthlyExpenses(): Promise<number> {
    await ensureAuthenticated();

    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const { data, error } = await supabase
      .from('transactions')
      .select('amount')
      .eq('type', 'expense')
      .gte('transaction_date', start.toISOString())
      .lt('transaction_date', nextMonth.toISOString());

    if (error) throw new Error(error.message);

    return (data ?? []).reduce(
      (total, transaction) => total + Number(transaction.amount),
      0,
    );
  },

  async getMonthlyIncome(): Promise<number> {
    await ensureAuthenticated();

    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const { data, error } = await supabase
      .from('transactions')
      .select('amount')
      .eq('type', 'income')
      .gte('transaction_date', start.toISOString())
      .lt('transaction_date', nextMonth.toISOString());

    if (error) throw new Error(error.message);

    return (data ?? []).reduce(
      (total, transaction) => total + Number(transaction.amount),
      0,
    );
  },

  async getCategories(): Promise<Category[]> {
    await ensureAuthenticated();

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw new Error(error.message);
    return data as Category[];
  },
  async create(payload: NewTransactionInput): Promise<Transaction> {
    const user = await ensureAuthenticated();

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
