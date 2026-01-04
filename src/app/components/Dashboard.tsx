import { Card } from "./ui/card";
import { ArrowUpRight, ArrowDownLeft, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { Button } from "./ui/button";

export function Dashboard() {
  const accounts = [
    { name: "Checking Account", number: "****4532", balance: 12543.89, type: "checking" },
    { name: "Savings Account", number: "****7821", balance: 45789.23, type: "savings" },
    { name: "Investment Account", number: "****9012", balance: 89234.12, type: "investment" },
  ];

  const transactions = [
    { id: 1, name: "Starbucks Coffee", amount: -5.45, date: "Jan 2, 2026", type: "expense", category: "Food & Drink" },
    { id: 2, name: "Salary Deposit", amount: 5400.00, date: "Jan 1, 2026", type: "income", category: "Salary" },
    { id: 3, name: "Amazon Purchase", amount: -124.99, date: "Dec 31, 2025", type: "expense", category: "Shopping" },
    { id: 4, name: "Netflix Subscription", amount: -15.99, date: "Dec 30, 2025", type: "expense", category: "Entertainment" },
    { id: 5, name: "Freelance Payment", amount: 850.00, date: "Dec 29, 2025", type: "income", category: "Freelance" },
    { id: 6, name: "Grocery Store", amount: -87.32, date: "Dec 28, 2025", type: "expense", category: "Groceries" },
  ];

  const stats = [
    { label: "Total Balance", value: "$147,567.24", change: "+12.5%", isPositive: true },
    { label: "Monthly Income", value: "$6,250.00", change: "+8.2%", isPositive: true },
    { label: "Monthly Expenses", value: "$3,842.67", change: "-3.4%", isPositive: true },
    { label: "Savings Rate", value: "38.5%", change: "+2.1%", isPositive: true },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl mb-1 dark:text-white">Welcome back, John</h1>
        <p className="text-slate-600 dark:text-slate-400">Here's what's happening with your accounts today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 dark:bg-slate-800 dark:border-slate-700">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
              <div className={`flex items-center gap-1 text-xs ${stat.isPositive ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
                {stat.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                <span>{stat.change}</span>
              </div>
            </div>
            <p className="text-2xl dark:text-white">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Accounts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl dark:text-white">Your Accounts</h2>
          <Button variant="outline" size="sm">View All</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {accounts.map((account, index) => (
            <Card key={index} className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 text-white">
              <div className="mb-4">
                <p className="text-sm text-slate-300">{account.name}</p>
                <p className="text-xs text-slate-400">{account.number}</p>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5" />
                <p className="text-2xl">{account.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
              <p className="text-xs text-slate-400 uppercase">{account.type}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl dark:text-white">Recent Transactions</h2>
          <Button variant="outline" size="sm">View All</Button>
        </div>

        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <div className="divide-y dark:divide-slate-700">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'income' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                  }`}>
                    {transaction.type === 'income' ? (
                      <ArrowDownLeft className={`w-5 h-5 text-green-600 dark:text-green-500`} />
                    ) : (
                      <ArrowUpRight className={`w-5 h-5 text-red-600 dark:text-red-500`} />
                    )}
                  </div>
                  <div>
                    <p className="dark:text-white">{transaction.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{transaction.category}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={transaction.type === 'income' ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}>
                    {transaction.type === 'income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{transaction.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}