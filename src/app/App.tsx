import { useState, useEffect } from "react";
import { WeatherStation } from "./components/WeatherStation";
import { HistoricalData } from "./components/HistoricalData";
import { AlertsPanel } from "./components/AlertsPanel";
import { Activity, BarChart3, Bell } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("station");

  const renderContent = () => {
    switch (activeTab) {
      case "station":
        return <WeatherStation />;
      case "history":
        return <HistoricalData />;
      case "alerts":
        return <AlertsPanel />;
      default:
        return <WeatherStation />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl text-white mb-1">Labcenter Weather Station</h1>
              <p className="text-sm text-slate-400">Real-time IoT Weather Monitoring</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-full">
                <span className="text-xs text-green-400">● Live</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-slate-900/30 backdrop-blur-sm border-b border-slate-700">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab("station")}
              className={`px-4 py-3 flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === "station"
                  ? "border-blue-500 text-white"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Weather Station</span>
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`px-4 py-3 flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === "history"
                  ? "border-blue-500 text-white"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Historical Data</span>
            </button>
            <button
              onClick={() => setActiveTab("alerts")}
              className={`px-4 py-3 flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === "alerts"
                  ? "border-blue-500 text-white"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <Bell className="w-4 h-4" />
              <span>Alerts</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {renderContent()}
      </main>
    </div>
  );
}
