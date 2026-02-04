
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Expense, CATEGORIES } from '@/types/expense';

interface CategoryChartProps {
  expenses: Expense[];
}

export const CategoryChart: React.FC<CategoryChartProps> = ({ expenses }) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const currentMonthExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
  });

  const chartData = Object.entries(CATEGORIES).map(([key, value]) => {
    const categoryExpenses = currentMonthExpenses.filter(expense => expense.category === key);
    const amount = categoryExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    return {
      name: value.label,
      value: amount,
      icon: value.icon,
    };
  }).filter(item => item.value > 0);

  const COLORS = ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B'];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('ko-KR').format(value) + '원';
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-purple-600">{formatCurrency(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  const monthName = currentDate.toLocaleDateString('ko-KR', { month: 'long' });

  if (chartData.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📈</div>
        <h3 className="text-lg font-semibold text-gray-600 mb-2">차트를 표시할 데이터가 없습니다</h3>
        <p className="text-gray-500">이번 달 지출을 추가하면 차트를 볼 수 있어요!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{monthName} 지출 차트</h2>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div style={{ width: '100%', height: '300px' }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">상세 내역</h3>
        <div className="space-y-3">
          {chartData
            .sort((a, b) => b.value - a.value)
            .map((item, index) => (
              <div key={item.name} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium text-gray-800">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{formatCurrency(item.value)}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
