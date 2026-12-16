import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { transactionsService } from '../services/transactionsService';
import type { NewTransactionInput } from '../type/database';

export function useTransactions() {
  const queryClient = useQueryClient();

  const transactionsQuery = useQuery({
    queryKey: ['transactions'],
    queryFn: transactionsService.getAll,
  });

  const categories = useQuery({
    queryKey: ['categories'],
    queryFn: transactionsService.getCategories,
  });

  const createMutation = useMutation({
    mutationFn: (newTx: NewTransactionInput) =>
      transactionsService.create(newTx),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
  const deleteMutation = useMutation({
    mutationFn: (id: string) => transactionsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });

  return {
    transactions: transactionsQuery.data ?? [],
    categories: categories.data ?? [],
    isLoading: transactionsQuery.isLoading || categories.isLoading,
    error: transactionsQuery.error ?? categories.error,
    createTransaction: createMutation.mutate,
    createTransactionAsync: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    deleteTransaction: deleteMutation.mutate,
    deleteTransactionAsync: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
  };
}
