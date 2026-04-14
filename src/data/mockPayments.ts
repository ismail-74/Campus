import type { Payment, Installment } from '../types'

// ===========================
// PAYMENT STATS
// ===========================
export const paymentStats = {
  totalFee: 5000,
  amountPaid: 3800,
  outstanding: 1200,
  nextPayment: 600,
  nextDueDate: 'March 15, 2026',
  progressPercent: 76,
}

// ===========================
// FEE BREAKDOWN
// ===========================
export const feeBreakdown = [
  { label: 'Tuition Fee',   amount: 4200 },
  { label: 'Lab Fees',      amount: 400  },
  { label: 'Library Fee',   amount: 150  },
  { label: 'Technology Fee',amount: 150  },
  { label: 'Activity Fee',  amount: 100  },
]

// ===========================
// INSTALLMENTS
// ===========================
export const installments: Installment[] = [
  {
    id: 1,
    dueDate: 'Sep 15, 2025',
    amount: 1250,
    status: 'Paid',
    paidDate: '9/12/2025',
  },
  {
    id: 2,
    dueDate: 'Nov 15, 2025',
    amount: 1250,
    status: 'Paid',
    paidDate: '11/10/2025',
  },
  {
    id: 3,
    dueDate: 'Jan 15, 2026',
    amount: 1300,
    status: 'Paid',
    paidDate: '1/14/2026',
  },
  {
    id: 4,
    dueDate: 'Mar 15, 2026',
    amount: 600,
    status: 'Pending',
  },
  {
    id: 5,
    dueDate: 'May 15, 2026',
    amount: 600,
    status: 'Upcoming',
  },
]

// ===========================
// PAYMENT HISTORY
// ===========================
export const paymentHistory: Payment[] = [
  {
    id: '1',
    transactionId: 'PAY-2025-001',
    date: 'Sep 12, 2025',
    description: 'Tuition Fee - Fall 2025',
    method: 'Credit Card',
    amount: 1250,
    status: 'Completed',
  },
  {
    id: '2',
    transactionId: 'PAY-2025-002',
    date: 'Nov 10, 2025',
    description: 'Tuition Fee - Fall 2025',
    method: 'Bank Transfer',
    amount: 1250,
    status: 'Completed',
  },
  {
    id: '3',
    transactionId: 'PAY-2026-001',
    date: 'Jan 14, 2026',
    description: 'Tuition Fee - Spring 2026',
    method: 'Credit Card',
    amount: 1300,
    status: 'Completed',
  },
]

// ===========================
// ADMIN REVENUE STATS
// ===========================
export const revenueStats = {
  total: 847290,
  trend: '+18.7%',
  monthly: [
    { month: 'Jan', amount: 120000 },
    { month: 'Feb', amount: 135000 },
    { month: 'Mar', amount: 148000 },
    { month: 'Apr', amount: 142000 },
    { month: 'May', amount: 159000 },
    { month: 'Jun', amount: 160000 },
  ],
}