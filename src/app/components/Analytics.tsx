import { Card } from "./ui/card";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export function Analytics() {
  const monthlyData = [
    { month: "Jul", income: 5200, expenses: 3800 },
    { month: "Aug", income: 5400, expenses: 4100 },
    { month: "Sep", income: 5100, expenses: 3900 },
    { month: "Oct", income: 5600, expenses: 4200 },
    { month: "Nov", income: 5300, expenses: 3700 },
    { month: "Dec", income: 6250, expenses: 3842 },
  ];

  const balanceData = [
    { month: "Jul", balance: 135000 },
    { month: "Aug", balance: 138000 },
    { month: "Sep", balance: 142000 },
    { month: "Oct", balance: 145000 },
    { month: "Nov", balance: 143000 },
    { month: "Dec", balance: 147567 },
  ];

  const categoryData = [
    { name: "Food & Drink", value: 850, color: "#3b82f6" },
    { name: "Shopping", value: 1200, color: "#8b5cf6" },
    { name: "Transportation", value: 450, color: "#10b981" },
    { name: "Entertainment", value: 350, color: "#f59e0b" },
    { name: "Bills", value: 992, color: "#ef4444" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl mb-1 dark:text-white">Analytics</h1>
        <p className="text-slate-600 dark:text-slate-400">Track your spending patterns and financial trends.</p>
      </div>

      {/* Balance Trend */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-xl mb-4 dark:text-white">Balance Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={balanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="balance" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income vs Expenses */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-xl mb-4 dark:text-white">Income vs Expenses</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="income" fill="#10b981" />
              <Bar dataKey="expenses" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Spending by Category */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-xl mb-4 dark:text-white">Spending by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-xl mb-4 dark:text-white">Category Breakdown</h2>
        <div className="space-y-4">
          {categoryData.map((category) => (
            <div key={category.name}>
              <div className="flex justify-between mb-2">
                <span className="dark:text-white">{category.name}</span>
                <span className="dark:text-white">${category.value}</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                <div
                  className="h-2 rounded-full"
                  style={{
                    width: `${(category.value / categoryData.reduce((sum, cat) => sum + cat.value, 0)) * 100}%`,
                    backgroundColor: category.color,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Financial Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <p className="text-sm text-green-800 dark:text-green-400 mb-1">Average Monthly Income</p>
          <p className="text-2xl text-green-900 dark:text-green-300">$5,475</p>
          <p className="text-xs text-green-600 dark:text-green-500 mt-2">+8.3% from last quarter</p>
        </Card>

        <Card className="p-6 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
          <p className="text-sm text-red-800 dark:text-red-400 mb-1">Average Monthly Expenses</p>
          <p className="text-2xl text-red-900 dark:text-red-300">$3,929</p>
          <p className="text-xs text-red-600 dark:text-red-500 mt-2">+2.1% from last quarter</p>
        </Card>

        <Card className="p-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-800 dark:text-blue-400 mb-1">Average Savings</p>
          <p className="text-2xl text-blue-900 dark:text-blue-300">$1,546</p>
          <p className="text-xs text-blue-600 dark:text-blue-500 mt-2">28.2% savings rate</p>
        </Card>
      </div>
    </div>
  );
}