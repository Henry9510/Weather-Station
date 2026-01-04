import { Card } from "./ui/card";
import { DollarSign, Wallet, TrendingUp } from "lucide-react";

export function Accounts() {
  const accounts = [
    {
      id: 1,
      name: "Checking Account",
      number: "****4532",
      balance: 12543.89,
      type: "Checking",
      currency: "USD",
      transactions: 156,
      lastActivity: "2 hours ago",
    },
    {
      id: 2,
      name: "Savings Account",
      number: "****7821",
      balance: 45789.23,
      type: "Savings",
      currency: "USD",
      transactions: 43,
      lastActivity: "1 day ago",
      interestRate: "2.5%",
    },
    {
      id: 3,
      name: "Investment Account",
      number: "****9012",
      balance: 89234.12,
      type: "Investment",
      currency: "USD",
      transactions: 78,
      lastActivity: "3 hours ago",
      returns: "+12.4%",
    },
    {
      id: 4,
      name: "Business Account",
      number: "****3456",
      balance: 23456.78,
      type: "Business",
      currency: "USD",
      transactions: 234,
      lastActivity: "30 minutes ago",
    },
  ];

  const recentActivity = [
    { account: "Checking", action: "Direct Deposit", amount: 5400.00, time: "2 hours ago" },
    { account: "Savings", action: "Auto Transfer", amount: 500.00, time: "1 day ago" },
    { account: "Investment", action: "Stock Purchase", amount: -1200.00, time: "3 hours ago" },
    { account: "Business", action: "Invoice Payment", amount: 2340.00, time: "30 minutes ago" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl mb-1 dark:text-white">Accounts</h1>
        <p className="text-slate-600 dark:text-slate-400">View and manage all your bank accounts.</p>
      </div>

      {/* Total Balance */}
      <Card className="p-6 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/80 mb-2">Total Balance</p>
            <p className="text-4xl mb-4">$171,024.02</p>
            <p className="text-sm text-white/80">Across 4 accounts</p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <Wallet className="w-6 h-6" />
          </div>
        </div>
      </Card>

      {/* Accounts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {accounts.map((account) => (
          <Card key={account.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer dark:bg-slate-800 dark:border-slate-700">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg dark:text-white">{account.name}</h3>
                  <span className="text-xs bg-slate-100 dark:bg-slate-700 dark:text-slate-300 px-2 py-1 rounded">{account.type}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{account.number}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>

            <div className="mb-4">
              <p className="text-3xl dark:text-white">${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{account.currency}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
              <div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Transactions</p>
                <p className="text-sm dark:text-white">{account.transactions}</p>
              </div>
              <div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Last Activity</p>
                <p className="text-sm dark:text-white">{account.lastActivity}</p>
              </div>
              {account.interestRate && (
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Interest Rate</p>
                  <p className="text-sm text-green-600 dark:text-green-500">{account.interestRate}</p>
                </div>
              )}
              {account.returns && (
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Returns</p>
                  <p className="text-sm text-green-600 dark:text-green-500">{account.returns}</p>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl mb-4 dark:text-white">Recent Activity</h2>
        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <div className="divide-y dark:divide-slate-700">
            {recentActivity.map((activity, index) => (
              <div key={index} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.amount > 0 ? 'bg-green-100 dark:bg-green-900/30' : 'bg-blue-100 dark:bg-blue-900/30'
                  }`}>
                    <TrendingUp className={`w-5 h-5 ${activity.amount > 0 ? 'text-green-600 dark:text-green-500' : 'text-blue-600 dark:text-blue-400'}`} />
                  </div>
                  <div>
                    <p className="dark:text-white">{activity.action}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{activity.account} Account</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={activity.amount > 0 ? 'text-green-600 dark:text-green-500' : 'text-blue-600 dark:text-blue-400'}>
                    {activity.amount > 0 ? '+' : ''}${Math.abs(activity.amount).toFixed(2)}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}