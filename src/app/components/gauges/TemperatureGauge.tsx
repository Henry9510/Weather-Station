interface TemperatureGaugeProps {
  celsius: number;
  fahrenheit: number;
}

export function TemperatureGauge({ celsius, fahrenheit }: TemperatureGaugeProps) {
  // Calculate mercury height (0-100% based on -40 to 50°C range)
  const mercuryHeight = Math.max(0, Math.min(100, ((celsius + 40) / 90) * 100));

  // Determine color based on temperature
  const getColor = (temp: number) => {
    if (temp < 0) return "#3b82f6"; // blue
    if (temp < 10) return "#06b6d4"; // cyan
    if (temp < 20) return "#10b981"; // green
    if (temp < 30) return "#f59e0b"; // amber
    return "#ef4444"; // red
  };

  const color = getColor(celsius);

  return (
    <div className="flex items-center justify-center gap-8">
      {/* Thermometer */}
      <div className="relative w-20 h-64">
        {/* Background tube */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-8 h-52 bg-gradient-to-b from-slate-600 to-slate-700 rounded-full border-2 border-slate-500"></div>

        {/* Bulb */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-2 w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full border-2 border-slate-500"></div>

        {/* Mercury */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-8 w-4 transition-all duration-1000" style={{ height: `${mercuryHeight * 0.45}%` }}>
          <div className="w-full h-full rounded-t-full" style={{ backgroundColor: color }}></div>
        </div>

        {/* Bulb mercury */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-3 w-8 h-8 rounded-full" style={{ backgroundColor: color }}></div>

        {/* Scale markers - Fahrenheit (left) */}
        <div className="absolute left-0 top-0 h-52 flex flex-col justify-between text-xs text-slate-400">
          <span>120</span>
          <span>100</span>
          <span>80</span>
          <span>60</span>
          <span>40</span>
          <span>20</span>
          <span>0</span>
          <span>-20</span>
          <span>-40</span>
        </div>

        {/* Scale markers - Celsius (right) */}
        <div className="absolute right-0 top-0 h-52 flex flex-col justify-between text-xs text-slate-400">
          <span>50</span>
          <span>40</span>
          <span>30</span>
          <span>20</span>
          <span>10</span>
          <span>0</span>
          <span>-10</span>
          <span>-20</span>
          <span>-30</span>
        </div>

        {/* Labels */}
        <div className="absolute -top-6 left-0 text-xs text-white">F</div>
        <div className="absolute -top-6 right-0 text-xs text-white">C</div>
      </div>

      {/* Digital Display */}
      <div className="text-center">
        <div className="text-4xl text-white mb-2">{celsius.toFixed(1)}°C</div>
        <div className="text-2xl text-slate-400">{fahrenheit.toFixed(1)}°F</div>
      </div>
    </div>
  );
}
