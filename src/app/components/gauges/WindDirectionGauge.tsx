interface WindDirectionGaugeProps {
  value: number; // degrees (0-360)
}

export function WindDirectionGauge({ value }: WindDirectionGaugeProps) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const directionAngle = (value % 360 + 360) % 360;

  // Get cardinal direction
  const getDirection = () => {
    const index = Math.round(directionAngle / 45) % 8;
    return directions[index];
  };

  return (
    <div className="relative w-full max-w-xs mx-auto">
      {/* Compass Background */}
      <div className="relative aspect-square bg-gradient-to-br from-slate-800 to-slate-900 rounded-full border-4 border-slate-700 shadow-xl">
        {/* Inner circle */}
        <div className="absolute inset-4 bg-gradient-to-br from-slate-900 to-black rounded-full border-2 border-slate-600"></div>

        <svg className="w-full h-full" viewBox="0 0 200 200">
          {/* Compass rose background */}
          <circle cx="100" cy="100" r="90" fill="none" stroke="#1e293b" strokeWidth="1" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="#1e293b" strokeWidth="1" />

          {/* Cardinal directions */}
          {["N", "E", "S", "W"].map((dir, i) => {
            const angle = i * 90;
            const rad = ((angle - 90) * Math.PI) / 180;
            const x = 100 + Math.cos(rad) * 75;
            const y = 100 + Math.sin(rad) * 75;

            return (
              <text
                key={dir}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-300 text-lg font-bold"
              >
                {dir}
              </text>
            );
          })}

          {/* Intermediate directions */}
          {["NE", "SE", "SW", "NW"].map((dir, i) => {
            const angle = 45 + i * 90;
            const rad = ((angle - 90) * Math.PI) / 180;
            const x = 100 + Math.cos(rad) * 75;
            const y = 100 + Math.sin(rad) * 75;

            return (
              <text
                key={dir}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-500 text-sm"
              >
                {dir}
              </text>
            );
          })}

          {/* Degree markers */}
          {Array.from({ length: 36 }, (_, i) => i * 10).map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const x1 = 100 + Math.cos(rad) * 85;
            const y1 = 100 + Math.sin(rad) * 85;
            const x2 = 100 + Math.cos(rad) * (deg % 30 === 0 ? 75 : 82);
            const y2 = 100 + Math.sin(rad) * (deg % 30 === 0 ? 75 : 82);

            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={deg % 90 === 0 ? "#cbd5e1" : "#475569"}
                strokeWidth={deg % 90 === 0 ? "2" : "1"}
              />
            );
          })}

          {/* Wind arrow */}
          <g transform={`rotate(${directionAngle} 100 100)`}>
            {/* Tail (4 curved lines) */}
            <path
              d="M 85 100 Q 80 85, 75 70"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M 88 102 Q 84 90, 80 78"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M 88 98 Q 84 110, 80 122"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M 85 100 Q 80 115, 75 130"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Arrow head pointing to direction */}
            <polygon
              points="100,30 95,50 105,50"
              fill="#ef4444"
              stroke="#dc2626"
              strokeWidth="1"
            />

            {/* Center circle */}
            <circle cx="100" cy="100" r="8" fill="#ef4444" stroke="#1e293b" strokeWidth="2" />
          </g>
        </svg>

        {/* Center display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center mt-20">
            <div className="text-2xl text-white mb-1">{getDirection()}</div>
            <div className="text-sm text-slate-400">{directionAngle.toFixed(0)}°</div>
          </div>
        </div>
      </div>
    </div>
  );
}
