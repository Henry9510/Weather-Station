import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { AlertTriangle, CloudRain, Wind, Thermometer, Bell, CheckCircle, XCircle } from "lucide-react";

export function AlertsPanel() {
  const alerts = [
    {
      id: 1,
      type: "warning",
      icon: Wind,
      title: "High Wind Alert",
      description: "Wind speeds expected to reach 35 mph in the next 2 hours",
      time: "5 minutes ago",
      active: true,
    },
    {
      id: 2,
      type: "info",
      icon: CloudRain,
      title: "Rain Expected",
      description: "Light rain forecasted for the next 3 hours",
      time: "15 minutes ago",
      active: true,
    },
    {
      id: 3,
      type: "success",
      icon: CheckCircle,
      title: "Normal Conditions",
      description: "All weather parameters within normal range",
      time: "1 hour ago",
      active: false,
    },
    {
      id: 4,
      type: "warning",
      icon: Thermometer,
      title: "Temperature Drop",
      description: "Temperature expected to drop below 10°C tonight",
      time: "2 hours ago",
      active: true,
    },
  ];

  const thresholds = [
    { name: "High Temperature", value: "35°C", enabled: true },
    { name: "Low Temperature", value: "5°C", enabled: true },
    { name: "High Wind Speed", value: "30 mph", enabled: true },
    { name: "Heavy Rainfall", value: "20 mm/h", enabled: true },
    { name: "Low Pressure", value: "980 mBar", enabled: false },
    { name: "High Pressure", value: "1040 mBar", enabled: false },
  ];

  const getAlertColor = (type: string) => {
    switch (type) {
      case "warning":
        return "border-yellow-500/50 bg-yellow-500/10";
      case "danger":
        return "border-red-500/50 bg-red-500/10";
      case "info":
        return "border-blue-500/50 bg-blue-500/10";
      case "success":
        return "border-green-500/50 bg-green-500/10";
      default:
        return "border-slate-700 bg-slate-800/50";
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case "warning":
        return "text-yellow-400";
      case "danger":
        return "text-red-400";
      case "info":
        return "text-blue-400";
      case "success":
        return "text-green-400";
      default:
        return "text-slate-400";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-white mb-2">Weather Alerts</h2>
          <p className="text-slate-400">Manage notifications and alert thresholds</p>
        </div>
        <Button className="gap-2">
          <Bell className="w-4 h-4" />
          Configure Alerts
        </Button>
      </div>

      {/* Active Alerts */}
      <div>
        <h3 className="text-lg text-white mb-4">Active Alerts</h3>
        <div className="space-y-3">
          {alerts
            .filter((alert) => alert.active)
            .map((alert) => {
              const Icon = alert.icon;
              return (
                <Card key={alert.id} className={`p-4 ${getAlertColor(alert.type)} backdrop-blur-sm`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full bg-slate-900/50 flex items-center justify-center flex-shrink-0 ${getIconColor(alert.type)}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="text-white">{alert.title}</h4>
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-slate-400 hover:text-white">
                          <XCircle className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-sm text-slate-300 mb-2">{alert.description}</p>
                      <p className="text-xs text-slate-500">{alert.time}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
        </div>
      </div>

      {/* Alert Thresholds */}
      <div>
        <h3 className="text-lg text-white mb-4">Alert Thresholds</h3>
        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <div className="space-y-4">
            {thresholds.map((threshold, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                <div className="flex-1">
                  <p className="text-white">{threshold.name}</p>
                  <p className="text-sm text-slate-400">Threshold: {threshold.value}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded ${threshold.enabled ? "bg-green-500/20 text-green-400" : "bg-slate-700 text-slate-400"}`}>
                    {threshold.enabled ? "Enabled" : "Disabled"}
                  </span>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Alert History */}
      <div>
        <h3 className="text-lg text-white mb-4">Alert History</h3>
        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <div className="space-y-3">
            {alerts.map((alert) => {
              const Icon = alert.icon;
              return (
                <div key={alert.id} className="flex items-center gap-4 p-3 border-b border-slate-700 last:border-0">
                  <div className={`w-8 h-8 rounded-full bg-slate-900/50 flex items-center justify-center ${getIconColor(alert.type)}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white">{alert.title}</p>
                    <p className="text-xs text-slate-400">{alert.time}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${alert.active ? "bg-green-500" : "bg-slate-600"}`}></div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Notification Settings */}
      <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <h3 className="text-lg text-white mb-4">Notification Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white">Email Notifications</p>
              <p className="text-sm text-slate-400">Receive alerts via email</p>
            </div>
            <div className="w-12 h-6 bg-green-500 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white">Push Notifications</p>
              <p className="text-sm text-slate-400">Receive browser notifications</p>
            </div>
            <div className="w-12 h-6 bg-green-500 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white">SMS Alerts</p>
              <p className="text-sm text-slate-400">Receive critical alerts via SMS</p>
            </div>
            <div className="w-12 h-6 bg-slate-600 rounded-full relative cursor-pointer">
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
