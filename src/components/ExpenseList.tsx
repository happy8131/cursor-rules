
import React from 'react';
import { Expense, CATEGORIES } from '@/types/expense';
import { Minus } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDeleteExpense }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount) + '원';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
      weekday: 'short',
    });
  };

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-lg font-semibold text-gray-600 mb-2">아직 지출 내역이 없습니다</h3>
        <p className="text-gray-500">하단의 + 버튼을 눌러 지출을 추가해보세요!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">최근 지출 내역</h2>
      {expenses.map((expense) => {
        const categoryInfo = CATEGORIES[expense.category];
        return (
          <div
            key={expense.id}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="text-2xl">{categoryInfo.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryInfo.color}`}>
                      {categoryInfo.label}
                    </span>
                    <span className="text-sm text-gray-500">{formatDate(expense.date)}</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    -{formatCurrency(expense.amount)}
                  </div>
                  {expense.memo && (
                    <p className="text-sm text-gray-600 mt-1 truncate">{expense.memo}</p>
                  )}
                </div>
              </div>
              <button
                onClick={() => onDeleteExpense(expense.id)}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors ml-2"
              >
                <Minus size={16} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
