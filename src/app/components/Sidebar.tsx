import { LayoutDashboard, CreditCard, Send, Wallet, Settings, ChartArea } from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "accounts", label: "Accounts", icon: Wallet },
    { id: "transfers", label: "Transfers", icon: Send },
    { id: "cards", label: "Cards", icon: CreditCard },
    { id: "analytics", label: "Analytics", icon: ChartArea },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 dark:bg-slate-950 text-white h-screen flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Wallet className="w-6 h-6" />
          </div>
          <span className="font-semibold">Portal Bank</span>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 dark:hover:bg-slate-900"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-800 dark:border-slate-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-700 dark:bg-slate-800 rounded-full flex items-center justify-center">
            <span>JD</span>
          </div>
          <div>
            <p className="text-sm">John Doe</p>
            <p className="text-xs text-slate-400">john.doe@email.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}