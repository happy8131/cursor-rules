
-- Create expenses table to store user expense data
CREATE TABLE public.expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('food', 'transport', 'shopping', 'other')),
  amount INTEGER NOT NULL CHECK (amount > 0),
  memo TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create an index on date for better query performance
CREATE INDEX idx_expenses_date ON public.expenses(date);

-- Create an index on category for filtering
CREATE INDEX idx_expenses_category ON public.expenses(category);
