import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { TemperatureGauge } from "./gauges/TemperatureGauge";
import { PressureGauge } from "./gauges/PressureGauge";
import { HumidityGauge } from "./gauges/HumidityGauge";
import { WindSpeedGauge } from "./gauges/WindSpeedGauge";
import { WindDirectionGauge } from "./gauges/WindDirectionGauge";
import { RainfallGauge } from "./gauges/RainfallGauge";
import { Cloud, Droplets, Wind, Gauge, Thermometer, Calendar } from "lucide-react";

interface WeatherData {
  temperature: { celsius: number; fahrenheit: number };
  pressure: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  rainfall: number;
  timestamp: Date;
}

export function WeatherStation() {
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: { celsius: 25, fahrenheit: 77 },
    pressure: 1010,
    humidity: 65,
    windSpeed: 15,
    windDirection: 225,
    rainfall: 5.2,
    timestamp: new Date(),
  });

  // Simulate real-time IoT data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWeatherData((prev) => ({
        temperature: {
          celsius: Math.max(-10, Math.min(50, prev.temperature.celsius + (Math.random() - 0.5) * 2)),
          fahrenheit: Math.max(14, Math.min(122, prev.temperature.fahrenheit + (Math.random() - 0.5) * 3.6)),
        },
        pressure: Math.max(960, Math.min(1060, prev.pressure + (Math.random() - 0.5) * 5)),
        humidity: Math.max(0, Math.min(100, prev.humidity + (Math.random() - 0.5) * 5)),
        windSpeed: Math.max(0, Math.min(50, prev.windSpeed + (Math.random() - 0.5) * 3)),
        windDirection: (prev.windDirection + (Math.random() - 0.5) * 20 + 360) % 360,
        rainfall: Math.max(0, prev.rainfall + Math.random() * 0.5),
        timestamp: new Date(),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Status Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <Thermometer className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Temperature</p>
              <p className="text-lg text-white">{weatherData.temperature.celsius.toFixed(1)}°C</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              <Gauge className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Pressure</p>
              <p className="text-lg text-white">{weatherData.pressure.toFixed(0)} mBar</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
              <Droplets className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Humidity</p>
              <p className="text-lg text-white">{weatherData.humidity.toFixed(0)}%</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <Wind className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Wind Speed</p>
              <p className="text-lg text-white">{weatherData.windSpeed.toFixed(1)} mph</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Gauges */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <h3 className="text-white mb-4 text-center">Temperature</h3>
          <TemperatureGauge
            celsius={weatherData.temperature.celsius}
            fahrenheit={weatherData.temperature.fahrenheit}
          />
        </Card>

        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <h3 className="text-white mb-4 text-center">Pressure</h3>
          <PressureGauge value={weatherData.pressure} />
        </Card>

        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <h3 className="text-white mb-4 text-center">Humidity</h3>
          <HumidityGauge value={weatherData.humidity} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <h3 className="text-white mb-4 text-center">Wind Gust (10 mins)</h3>
          <WindSpeedGauge value={weatherData.windSpeed} />
        </Card>

        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <h3 className="text-white mb-4 text-center">Wind Direction</h3>
          <WindDirectionGauge value={weatherData.windDirection} />
        </Card>

        <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <h3 className="text-white mb-4 text-center">Hourly Rainfall (mm)</h3>
          <RainfallGauge value={weatherData.rainfall} />
        </Card>
      </div>

      {/* Last Update */}
      <Card className="p-4 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <div className="flex items-center justify-center gap-2 text-slate-400 text-sm">
          <Calendar className="w-4 h-4" />
          <span>Last updated: {weatherData.timestamp.toLocaleTimeString()}</span>
        </div>
      </Card>
    </div>
  );
}
