import { Card } from "./ui/card";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export function HistoricalData() {
  // Mock historical data (last 24 hours)
  const temperatureData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    temperature: 20 + Math.sin(i / 3) * 8 + Math.random() * 3,
    humidity: 60 + Math.cos(i / 4) * 20 + Math.random() * 5,
  }));

  const pressureData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    pressure: 1010 + Math.sin(i / 5) * 15 + Math.random() * 5,
  }));

  const windData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    speed: 10 + Math.abs(Math.sin(i / 3)) * 15 + Math.random() * 5,
    gust: 15 + Math.abs(Math.sin(i / 3)) * 20 + Math.random() * 8,
  }));

  const rainfallData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    rainfall: Math.random() > 0.7 ? Math.random() * 5 : 0,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-white mb-2">Historical Weather Data</h2>
        <p className="text-slate-400">Last 24 hours of weather measurements</p>
      </div>

      {/* Temperature & Humidity */}
      <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <h3 className="text-lg text-white mb-4">Temperature & Humidity Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={temperatureData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis yAxisId="left" stroke="#94a3b8" />
            <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #475569",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="temperature"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
              name="Temperature (°C)"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="humidity"
              stroke="#06b6d4"
              strokeWidth={2}
              dot={false}
              name="Humidity (%)"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Atmospheric Pressure */}
      <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <h3 className="text-lg text-white mb-4">Atmospheric Pressure</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={pressureData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[980, 1040]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #475569",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Area
              type="monotone"
              dataKey="pressure"
              stroke="#8b5cf6"
              fill="#8b5cf6"
              fillOpacity={0.3}
              name="Pressure (mBar)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Wind Speed */}
        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <h3 className="text-lg text-white mb-4">Wind Speed & Gusts</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={windData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="speed"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
                name="Wind Speed (mph)"
              />
              <Line
                type="monotone"
                dataKey="gust"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={false}
                strokeDasharray="5 5"
                name="Wind Gust (mph)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Rainfall */}
        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <h3 className="text-lg text-white mb-4">Rainfall</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rainfallData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Bar dataKey="rainfall" fill="#3b82f6" name="Rainfall (mm)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-500/50">
          <div className="text-center">
            <p className="text-sm text-slate-300 mb-1">Avg Temperature</p>
            <p className="text-2xl text-white">23.5°C</p>
            <p className="text-xs text-slate-400 mt-1">Last 24h</p>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-500/50">
          <div className="text-center">
            <p className="text-sm text-slate-300 mb-1">Avg Pressure</p>
            <p className="text-2xl text-white">1012 mBar</p>
            <p className="text-xs text-slate-400 mt-1">Last 24h</p>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/50">
          <div className="text-center">
            <p className="text-sm text-slate-300 mb-1">Avg Wind Speed</p>
            <p className="text-2xl text-white">14.2 mph</p>
            <p className="text-xs text-slate-400 mt-1">Last 24h</p>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/50">
          <div className="text-center">
            <p className="text-sm text-slate-300 mb-1">Total Rainfall</p>
            <p className="text-2xl text-white">12.4 mm</p>
            <p className="text-xs text-slate-400 mt-1">Last 24h</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
