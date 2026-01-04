import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Send, ArrowLeftRight } from "lucide-react";
import { useState } from "react";

export function Transfers() {
  const [amount, setAmount] = useState("");
  const [fromAccount, setFromAccount] = useState("");
  const [toAccount, setToAccount] = useState("");

  const recentTransfers = [
    { id: 1, to: "Sarah Johnson", amount: 250.00, date: "Jan 1, 2026", status: "Completed" },
    { id: 2, to: "Michael Chen", amount: 150.00, date: "Dec 28, 2025", status: "Completed" },
    { id: 3, to: "Emma Wilson", amount: 500.00, date: "Dec 25, 2025", status: "Completed" },
  ];

  const quickContacts = [
    { name: "Sarah J.", initials: "SJ", account: "****4532" },
    { name: "Michael C.", initials: "MC", account: "****7821" },
    { name: "Emma W.", initials: "EW", account: "****9012" },
    { name: "David L.", initials: "DL", account: "****3456" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl mb-1 dark:text-white">Transfers</h1>
        <p className="text-slate-600 dark:text-slate-400">Send money to your contacts or between your accounts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transfer Form */}
        <div className="lg:col-span-2">
          <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-6">
              <Send className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h2 className="text-xl dark:text-white">New Transfer</h2>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="from">From Account</Label>
                <Select value={fromAccount} onValueChange={setFromAccount}>
                  <SelectTrigger id="from">
                    <SelectValue placeholder="Select account" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="checking">Checking Account (****4532) - $12,543.89</SelectItem>
                    <SelectItem value="savings">Savings Account (****7821) - $45,789.23</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-center">
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                  <ArrowLeftRight className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </div>
              </div>

              <div>
                <Label htmlFor="to">To Account / Recipient</Label>
                <Select value={toAccount} onValueChange={setToAccount}>
                  <SelectTrigger id="to">
                    <SelectValue placeholder="Select recipient" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sarah">Sarah Johnson (****4532)</SelectItem>
                    <SelectItem value="michael">Michael Chen (****7821)</SelectItem>
                    <SelectItem value="emma">Emma Wilson (****9012)</SelectItem>
                    <SelectItem value="external">External Account</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="amount">Amount</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400">$</span>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-7"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="note">Note (Optional)</Label>
                <Input id="note" placeholder="Add a note..." />
              </div>

              <div className="flex gap-2 pt-4">
                <Button className="flex-1">Send Money</Button>
                <Button variant="outline">Schedule Transfer</Button>
              </div>
            </div>
          </Card>

          {/* Recent Transfers */}
          <Card className="p-6 mt-6 dark:bg-slate-800 dark:border-slate-700">
            <h2 className="text-xl mb-4 dark:text-white">Recent Transfers</h2>
            <div className="space-y-3">
              {recentTransfers.map((transfer) => (
                <div key={transfer.id} className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                  <div>
                    <p className="dark:text-white">{transfer.to}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{transfer.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="dark:text-white">-${transfer.amount.toFixed(2)}</p>
                    <p className="text-sm text-green-600 dark:text-green-500">{transfer.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Quick Send */}
        <div>
          <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
            <h2 className="text-xl mb-4 dark:text-white">Quick Send</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Send money to frequent contacts</p>

            <div className="space-y-3">
              {quickContacts.map((contact, index) => (
                <button
                  key={index}
                  className="w-full flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors"
                >
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center">
                    <span className="text-sm">{contact.initials}</span>
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-sm dark:text-white">{contact.name}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{contact.account}</p>
                  </div>
                  <Send className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-6 mt-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <h3 className="mb-2 dark:text-white">Transfer Limits</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Daily limit: $10,000</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Remaining: $8,750</p>
          </Card>
        </div>
      </div>
    </div>
  );
}