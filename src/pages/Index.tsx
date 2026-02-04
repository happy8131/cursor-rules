
import React, { useState } from 'react';
import { AuthWrapper } from '@/components/AuthWrapper';
import { Header } from '@/components/Header';
import { ExpenseForm } from '@/components/ExpenseForm';
import { ExpenseList } from '@/components/ExpenseList';
import { MonthlyStats } from '@/components/MonthlyStats';
import { CategoryChart } from '@/components/CategoryChart';
import { useExpenses } from '@/hooks/useExpenses';
import { Plus, TrendingDown, PieChart } from 'lucide-react';

const Index = () => {
  const { expenses, loading, addExpense, deleteExpense } = useExpenses();
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'expenses' | 'stats' | 'chart'>('expenses');

  const handleAddExpense = async (expense: any) => {
    await addExpense(expense);
    setShowForm(false);
  };

  const handleDeleteExpense = async (id: string) => {
    await deleteExpense(id);
  };

  if (loading) {
    return (
      <AuthWrapper>
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <p className="text-gray-600">로딩 중...</p>
          </div>
        </div>
      </AuthWrapper>
    );
  }

  return (
    <AuthWrapper>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
        <Header />
        
        <div className="container mx-auto px-4 py-6 max-w-md">
          {/* Tab Navigation */}
          <div className="flex bg-white rounded-xl p-1 mb-6 shadow-sm">
            <button
              onClick={() => setActiveTab('expenses')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${
                activeTab === 'expenses'
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <TrendingDown size={18} />
              <span className="font-medium">지출내역</span>
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${
                activeTab === 'stats'
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <TrendingDown size={18} />
              <span className="font-medium">월별요약</span>
            </button>
            <button
              onClick={() => setActiveTab('chart')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${
                activeTab === 'chart'
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <PieChart size={18} />
              <span className="font-medium">차트</span>
            </button>
          </div>

          {/* Content */}
          {activeTab === 'expenses' && (
            <div className="space-y-6">
              <ExpenseList 
                expenses={expenses} 
                onDeleteExpense={handleDeleteExpense}
              />
            </div>
          )}

          {activeTab === 'stats' && (
            <MonthlyStats expenses={expenses} />
          )}

          {activeTab === 'chart' && (
            <CategoryChart expenses={expenses} />
          )}

          {/* Floating Add Button */}
          {activeTab === 'expenses' && (
            <button
              onClick={() => setShowForm(true)}
              className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <Plus size={24} />
            </button>
          )}

          {/* Expense Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50 p-4">
              <div className="bg-white rounded-t-3xl w-full max-w-md animate-slide-up">
                <ExpenseForm
                  onAddExpense={handleAddExpense}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </AuthWrapper>
  );
};

export default Index;
