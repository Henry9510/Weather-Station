interface HumidityGaugeProps {
  value: number; // 0-100 percentage
}

export function HumidityGauge({ value }: HumidityGaugeProps) {
  // Calculate angle (-135 to 135 degrees for 0-100 range)
  const normalizedValue = Math.max(0, Math.min(100, value));
  const percentage = normalizedValue / 100;
  const angle = -135 + percentage * 270;

  return (
    <div className="relative w-full max-w-xs mx-auto">
      {/* Analog Gauge Background */}
      <div className="relative aspect-square">
        {/* Outer ring */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          {/* Background arc */}
          <path
            d="M 30 170 A 85 85 0 1 1 170 170"
            fill="none"
            stroke="#334155"
            strokeWidth="20"
            strokeLinecap="round"
          />

          {/* Colored arc */}
          <path
            d="M 30 170 A 85 85 0 1 1 170 170"
            fill="none"
            stroke="url(#humidityGradient)"
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 267} 267`}
          />

          {/* Gradient definition */}
          <defs>
            <linearGradient id="humidityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {/* Scale markers */}
          {[0, 20, 40, 60, 80, 100].map((mark, i) => {
            const markAngle = -135 + (i / 5) * 270;
            const rad = (markAngle * Math.PI) / 180;
            const x1 = 100 + Math.cos(rad) * 75;
            const y1 = 100 + Math.sin(rad) * 75;
            const x2 = 100 + Math.cos(rad) * 65;
            const y2 = 100 + Math.sin(rad) * 65;

            return (
              <line
                key={mark}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#94a3b8"
                strokeWidth="2"
              />
            );
          })}

          {/* Needle */}
          <g transform={`rotate(${angle + 90} 100 100)`}>
            <line x1="100" y1="100" x2="100" y2="30" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <circle cx="100" cy="100" r="8" fill="#ef4444" />
            <circle cx="100" cy="100" r="4" fill="#1e293b" />
          </g>
        </svg>

        {/* Scale labels */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full">
            {[0, 20, 40, 60, 80, 100].map((mark, i) => {
              const markAngle = -135 + (i / 5) * 270;
              const rad = (markAngle * Math.PI) / 180;
              const distance = 90;
              const x = 50 + Math.cos(rad) * distance;
              const y = 50 + Math.sin(rad) * distance;

              return (
                <div
                  key={mark}
                  className="absolute text-xs text-slate-400"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {mark}
                </div>
              );
            })}
          </div>
        </div>

        {/* Center display */}
        <div className="absolute inset-0 flex items-center justify-center pt-12">
          <div className="text-center">
            <div className="text-3xl text-white mb-1">{value.toFixed(0)}</div>
            <div className="text-sm text-slate-400">% humidity</div>
          </div>
        </div>
      </div>
    </div>
  );
}
