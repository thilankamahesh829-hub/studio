export type Transaction = {
  id: string;
  type: 'revenue' | 'expense';
  amount: number;
  description: string;
  category: string;
  date: string;
};

export type Appointment = {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  notes?: string;
};
