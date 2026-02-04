
export interface Expense {
  id: string;
  date: string;
  category: 'food' | 'transport' | 'shopping' | 'other';
  amount: number;
  memo: string | null;
  created_at?: string;
  updated_at?: string;
}

export const CATEGORIES = {
  food: { label: '식비', color: 'bg-red-100 text-red-700', icon: '🍽️' },
  transport: { label: '교통비', color: 'bg-blue-100 text-blue-700', icon: '🚗' },
  shopping: { label: '쇼핑', color: 'bg-green-100 text-green-700', icon: '🛍️' },
  other: { label: '기타', color: 'bg-gray-100 text-gray-700', icon: '📝' },
};
