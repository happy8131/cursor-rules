
import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Expense } from '@/types/expense';
import { useToast } from '@/hooks/use-toast';

export const useExpenses = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch expenses from Supabase
  const { data: expenses = [], isLoading: loading, refetch } = useQuery({
    queryKey: ['expenses'],
    queryFn: async () => {
      console.log('Fetching expenses from Supabase...');
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('date', { ascending: false });

      if (error) {
        console.error('Error fetching expenses:', error);
        throw error;
      }

      console.log('Fetched expenses:', data);
      return data as Expense[];
    },
  });

  // Add expense mutation
  const addExpenseMutation = useMutation({
    mutationFn: async (expense: Omit<Expense, 'id' | 'created_at' | 'updated_at'>) => {
      console.log('Adding expense to Supabase:', expense);
      
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');
      
      const expenseWithUserId = {
        ...expense,
        user_id: user.id,
      };
      
      const { data, error } = await supabase
        .from('expenses')
        .insert([expenseWithUserId])
        .select()
        .single();

      if (error) {
        console.error('Error adding expense:', error);
        throw error;
      }

      console.log('Added expense:', data);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      toast({
        title: "성공",
        description: "지출이 추가되었습니다.",
      });
    },
    onError: (error) => {
      console.error('Error adding expense:', error);
      toast({
        title: "오류 발생",
        description: "지출 추가에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  // Delete expense mutation
  const deleteExpenseMutation = useMutation({
    mutationFn: async (id: string) => {
      console.log('Deleting expense from Supabase:', id);
      const { error } = await supabase
        .from('expenses')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting expense:', error);
        throw error;
      }

      console.log('Deleted expense:', id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      toast({
        title: "성공",
        description: "지출이 삭제되었습니다.",
      });
    },
    onError: (error) => {
      console.error('Error deleting expense:', error);
      toast({
        title: "오류 발생",
        description: "지출 삭제에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  const addExpense = (expense: Omit<Expense, 'id' | 'created_at' | 'updated_at'>) => {
    addExpenseMutation.mutate(expense);
  };

  const deleteExpense = (id: string) => {
    deleteExpenseMutation.mutate(id);
  };

  return {
    expenses,
    loading,
    addExpense,
    deleteExpense,
    refetch,
  };
};
