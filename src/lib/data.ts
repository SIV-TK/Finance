export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  status: "Completed" | "Pending";
};

export const recentTransactions: Transaction[] = [
  {
    id: "txn_1",
    date: "2024-07-20",
    description: "Spotify Subscription",
    amount: -9.99,
    category: "Entertainment",
    status: "Completed",
  },
  {
    id: "txn_2",
    date: "2024-07-19",
    description: "Naivas Supermarket",
    amount: -75.4,
    category: "Groceries",
    status: "Completed",
  },
  {
    id: "txn_3",
    date: "2024-07-18",
    description: "Monthly Salary",
    amount: 3000,
    category: "Income",
    status: "Completed",
  },
  {
    id: "txn_4",
    date: "2024-07-18",
    description: "Bolt Ride",
    amount: -12.5,
    category: "Transport",
    status: "Completed",
  },
  {
    id: "txn_5",
    date: "2024-07-17",
    description: "Java House Coffee",
    amount: -5.0,
    category: "Dining Out",
    status: "Completed",
  },
  {
    id: "txn_6",
    date: "2024-07-16",
    description: "Zuku Internet Bill",
    amount: -45.0,
    category: "Utilities",
    status: "Completed",
  },
];

export const budgetStatusData = [
  { category: "Groceries", spent: 340, budget: 500 },
  { category: "Dining Out", spent: 120, budget: 200 },
  { category: "Transport", spent: 80, budget: 150 },
  { category: "Entertainment", spent: 45, budget: 100 },
  { category: "Utilities", spent: 150, budget: 150 },
];

export const spendingChartData = [
  { name: "Groceries", value: 340 },
  { name: "Dining Out", value: 120 },
  { name: "Transport", value: 80 },
  { name: "Entertainment", value: 45 },
  { name: "Utilities", value: 150 },
  { name: "Shopping", value: 210 },
  { name: "Health", value: 65 },
];
