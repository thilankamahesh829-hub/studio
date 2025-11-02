import type { Transaction, Appointment } from './types';

export const transactions: Transaction[] = [
  { id: '1', type: 'revenue', amount: 1200.00, description: 'Website Design Project', category: 'Client Work', date: '2024-07-15' },
  { id: '2', type: 'expense', amount: 75.50, description: 'Software Subscription', category: 'Software', date: '2024-07-14' },
  { id: '3', type: 'revenue', amount: 450.00, description: 'Consulting Services', category: 'Consulting', date: '2024-07-13' },
  { id: '4', type: 'expense', amount: 120.00, description: 'Office Supplies', category: 'Supplies', date: '2024-07-12' },
  { id: '5', type: 'revenue', amount: 800.00, description: 'Logo Design', category: 'Client Work', date: '2024-07-11' },
  { id: '6', type: 'expense', amount: 250.00, description: 'Freelancer Payment', category: 'Contractors', date: '2024-07-10' },
  { id: '7', type: 'expense', amount: 45.00, description: 'Domain Name Renewal', category: 'Utilities', date: '2024-07-09' },
  { id: '8', type: 'revenue', amount: 2500.00, description: 'E-commerce Site Development', category: 'Client Work', date: '2024-07-08' },
];

export const appointments: Appointment[] = [
  { id: '1', title: 'Project Kickoff with Acme Corp', date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0], startTime: '10:00', endTime: '11:00' },
  { id: '2', title: 'Design Review with John D.', date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0], startTime: '14:00', endTime: '15:30' },
  { id: '3', title: 'Weekly Sync with Marketing Team', date: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString().split('T')[0], startTime: '09:00', endTime: '09:30' },
  { id: '4', title: 'Client Follow-up: Innovate LLC', date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().split('T')[0], startTime: '11:00', endTime: '11:30' },
  { id: '5', title: 'Dentist Appointment', date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split('T')[0], startTime: '16:00', endTime: '17:00' },
];

export const weeklyChartData = [
  { date: 'Jul 1', revenue: 1200, expenses: 750 },
  { date: 'Jul 2', revenue: 900, expenses: 600 },
  { date: 'Jul 3', revenue: 1500, expenses: 1000 },
  { date: 'Jul 4', revenue: 800, expenses: 500 },
  { date: 'Jul 5', revenue: 1800, expenses: 1200 },
  { date: 'Jul 6', revenue: 1100, expenses: 700 },
  { date: 'Jul 7', revenue: 1600, expenses: 950 },
];
