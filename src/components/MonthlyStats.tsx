
import React from 'react';
import { Expense, CATEGORIES } from '@/types/expense';

interface MonthlyStatsProps {
  expenses: Expense[];
}

export const MonthlyStats: React.FC<MonthlyStatsProps> = ({ expenses }) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const currentMonthExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
  });

  const totalAmount = currentMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const categoryStats = Object.keys(CATEGORIES).map(category => {
    const categoryExpenses = currentMonthExpenses.filter(expense => expense.category === category);
    const amount = categoryExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const percentage = totalAmount > 0 ? (amount / totalAmount) * 100 : 0;
    
    return {
      category: category as keyof typeof CATEGORIES,
      amount,
      percentage,
      count: categoryExpenses.length,
    };
  }).filter(stat => stat.amount > 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount) + '원';
  };

  const monthName = currentDate.toLocaleDateString('ko-KR', { month: 'long' });

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{monthName} 지출 요약</h2>
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl p-6">
          <div className="text-sm opacity-90 mb-1">이번 달 총 지출</div>
          <div className="text-3xl font-bold">{formatCurrency(totalAmount)}</div>
          <div className="text-sm opacity-90 mt-1">{currentMonthExpenses.length}건의 지출</div>
        </div>
      </div>

      {categoryStats.length > 0 ? (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">카테고리별 지출</h3>
          {categoryStats
            .sort((a, b) => b.amount - a.amount)
            .map(({ category, amount, percentage, count }) => {
              const categoryInfo = CATEGORIES[category];
              return (
                <div key={category} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{categoryInfo.icon}</div>
                      <div>
                        <div className="font-semibold text-gray-800">{categoryInfo.label}</div>
                        <div className="text-sm text-gray-500">{count}건</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">{formatCurrency(amount)}</div>
                      <div className="text-sm text-gray-500">{percentage.toFixed(1)}%</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">이번 달 지출 내역이 없습니다</h3>
          <p className="text-gray-500">지출을 추가하면 통계를 볼 수 있어요!</p>
        </div>
      )}
    </div>
  );
};
