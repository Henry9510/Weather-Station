import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { CreditCard, Lock, Plus, MoreVertical } from "lucide-react";

export function Cards() {
  const cards = [
    {
      id: 1,
      type: "Debit Card",
      number: "**** **** **** 4532",
      holder: "John Doe",
      expiry: "12/27",
      status: "Active",
      balance: 12543.89,
      gradient: "from-blue-600 to-purple-600",
    },
    {
      id: 2,
      type: "Credit Card",
      number: "**** **** **** 7821",
      holder: "John Doe",
      expiry: "08/28",
      status: "Active",
      balance: 3456.12,
      limit: 15000,
      gradient: "from-slate-800 to-slate-900",
    },
    {
      id: 3,
      type: "Virtual Card",
      number: "**** **** **** 9012",
      holder: "John Doe",
      expiry: "05/26",
      status: "Frozen",
      balance: 500.00,
      gradient: "from-emerald-600 to-teal-600",
    },
  ];

  const transactions = [
    { id: 1, merchant: "Amazon", amount: 124.99, date: "Jan 2, 2026", card: "****4532" },
    { id: 2, merchant: "Netflix", amount: 15.99, date: "Jan 1, 2026", card: "****7821" },
    { id: 3, merchant: "Starbucks", amount: 5.45, date: "Jan 2, 2026", card: "****4532" },
    { id: 4, merchant: "Uber", amount: 23.50, date: "Dec 31, 2025", card: "****4532" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-1 dark:text-white">Cards</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage your debit and credit cards.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add New Card
        </Button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.id} className="relative">
            <Card className={`p-6 bg-gradient-to-br ${card.gradient} text-white h-52 flex flex-col justify-between`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-white/80">{card.type}</p>
                  {card.status === "Frozen" && (
                    <div className="flex items-center gap-1 mt-1 text-xs bg-white/20 px-2 py-1 rounded w-fit">
                      <Lock className="w-3 h-3" />
                      <span>Frozen</span>
                    </div>
                  )}
                </div>
                <button className="text-white/80 hover:text-white">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div>
                <p className="text-xl tracking-wider mb-4">{card.number}</p>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-white/80 mb-1">Card Holder</p>
                    <p className="text-sm">{card.holder}</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/80 mb-1">Expires</p>
                    <p className="text-sm">{card.expiry}</p>
                  </div>
                  <div className="w-12 h-8 bg-white/20 rounded flex items-center justify-center">
                    <CreditCard className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Card Info Below */}
            <div className="mt-2 px-2">
              {card.limit ? (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Balance:</span>
                  <span>${card.balance.toFixed(2)} / ${card.limit.toFixed(2)}</span>
                </div>
              ) : (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Available:</span>
                  <span>${card.balance.toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Card Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button variant="outline" className="h-20 flex-col gap-2">
          <Lock className="w-5 h-5" />
          <span>Freeze Card</span>
        </Button>
        <Button variant="outline" className="h-20 flex-col gap-2">
          <CreditCard className="w-5 h-5" />
          <span>Card Details</span>
        </Button>
        <Button variant="outline" className="h-20 flex-col gap-2">
          <Plus className="w-5 h-5" />
          <span>Request PIN</span>
        </Button>
        <Button variant="outline" className="h-20 flex-col gap-2">
          <MoreVertical className="w-5 h-5" />
          <span>More Options</span>
        </Button>
      </div>

      {/* Recent Card Transactions */}
      <div>
        <h2 className="text-xl mb-4 dark:text-white">Recent Card Transactions</h2>
        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <div className="divide-y dark:divide-slate-700">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  </div>
                  <div>
                    <p className="dark:text-white">{transaction.merchant}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{transaction.card}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-red-600 dark:text-red-500">-${transaction.amount.toFixed(2)}</p>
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