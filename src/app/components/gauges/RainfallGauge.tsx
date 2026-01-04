interface RainfallGaugeProps {
  value: number; // mm (0-25 range)
}

export function RainfallGauge({ value }: RainfallGaugeProps) {
  // Calculate fill percentage (0-25mm range)
  const maxValue = 25;
  const normalizedValue = Math.max(0, Math.min(maxValue, value));
  const percentage = (normalizedValue / maxValue) * 100;

  // Determine color based on rainfall amount
  const getColor = (val: number) => {
    if (val < 5) return "#3b82f6"; // light rain - blue
    if (val < 15) return "#06b6d4"; // moderate rain - cyan
    return "#8b5cf6"; // heavy rain - purple
  };

  const color = getColor(normalizedValue);

  return (
    <div className="flex items-center justify-center gap-8">
      {/* Rainfall Tube */}
      <div className="relative w-20 h-64">
        {/* Outer tube */}
        <div className="absolute left-1/2 -translate-x-1/2 top-8 w-16 h-56 bg-gradient-to-b from-slate-700 to-slate-800 rounded-t-lg border-2 border-slate-600 overflow-hidden">
          {/* Water fill */}
          <div
            className="absolute bottom-0 left-0 right-0 transition-all duration-1000"
            style={{
              height: `${percentage}%`,
              background: `linear-gradient(to top, ${color}, ${color}88)`,
            }}
          >
            {/* Water ripple effect */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-white/30 animate-pulse"></div>
          </div>
        </div>

        {/* Cap */}
        <div className="absolute left-1/2 -translate-x-1/2 top-6 w-20 h-3 bg-gradient-to-b from-slate-600 to-slate-700 rounded-t-full border-2 border-slate-500 border-b-0"></div>

        {/* Scale markers (right side) */}
        <div className="absolute right-0 top-8 h-56 flex flex-col justify-between text-xs text-slate-400">
          <span>25</span>
          <span>20</span>
          <span>15</span>
          <span>10</span>
          <span>5</span>
          <span>0</span>
        </div>

        {/* Scale lines */}
        {[0, 5, 10, 15, 20, 25].map((mark, i) => {
          const bottomPosition = ((mark / 25) * 100);
          return (
            <div
              key={mark}
              className="absolute left-1/2 -translate-x-1/2 w-16 border-t border-slate-500/50"
              style={{ bottom: `${8 + (bottomPosition / 100) * 224}px` }}
            ></div>
          );
        })}

        {/* Tube shadow/shine effects */}
        <div className="absolute left-1/2 -translate-x-1/2 top-8 w-4 h-56 bg-gradient-to-r from-white/10 to-transparent rounded-tl-lg pointer-events-none"></div>
        <div className="absolute left-1/2 -translate-x-1/2 top-8 w-4 h-56 bg-gradient-to-l from-black/20 to-transparent rounded-tr-lg pointer-events-none ml-12"></div>
      </div>

      {/* Digital Display */}
      <div className="text-center">
        <div className="text-4xl text-white mb-2">{value.toFixed(1)}</div>
        <div className="text-lg text-slate-400">mm</div>
        <div className="mt-4 text-xs text-slate-500">
          {value < 1 ? "Dry" : value < 5 ? "Light" : value < 15 ? "Moderate" : "Heavy"}
        </div>
      </div>
    </div>
  );
}
