interface WindSpeedGaugeProps {
  value: number; // mph (0-50 range)
}

export function WindSpeedGauge({ value }: WindSpeedGaugeProps) {
  // Calculate angle (-135 to 135 degrees for 0-50 range)
  const maxValue = 50;
  const normalizedValue = Math.max(0, Math.min(maxValue, value));
  const percentage = normalizedValue / maxValue;
  const angle = -135 + percentage * 270;

  return (
    <div className="relative w-full max-w-xs mx-auto">
      {/* Analog Gauge Background */}
      <div className="relative aspect-square bg-gradient-to-br from-slate-800 to-slate-900 rounded-full border-4 border-slate-700 shadow-xl">
        {/* Inner circle */}
        <div className="absolute inset-4 bg-gradient-to-br from-slate-900 to-black rounded-full border-2 border-slate-600"></div>

        {/* Outer ring */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          {/* Background arc */}
          <circle cx="100" cy="100" r="85" fill="none" stroke="#1e293b" strokeWidth="2" />

          {/* Scale markers */}
          {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map((mark, i) => {
            const markAngle = -135 + (i / 10) * 270;
            const rad = (markAngle * Math.PI) / 180;
            const isMajor = mark % 10 === 0;
            const x1 = 100 + Math.cos(rad) * 85;
            const y1 = 100 + Math.sin(rad) * 85;
            const x2 = 100 + Math.cos(rad) * (isMajor ? 75 : 80);
            const y2 = 100 + Math.sin(rad) * (isMajor ? 75 : 80);

            return (
              <line
                key={mark}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isMajor ? "#cbd5e1" : "#475569"}
                strokeWidth={isMajor ? "2" : "1"}
              />
            );
          })}

          {/* Needle */}
          <g transform={`rotate(${angle + 90} 100 100)`}>
            <polygon points="100,35 98,100 102,100" fill="#ef4444" />
            <circle cx="100" cy="100" r="6" fill="#ef4444" stroke="#1e293b" strokeWidth="2" />
          </g>
        </svg>

        {/* Scale labels */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full">
            {[0, 10, 20, 30, 40, 50].map((mark, i) => {
              const markAngle = -135 + (i / 5) * 270;
              const rad = (markAngle * Math.PI) / 180;
              const distance = 68;
              const x = 50 + Math.cos(rad) * distance;
              const y = 50 + Math.sin(rad) * distance;

              return (
                <div
                  key={mark}
                  className="absolute text-sm text-slate-300"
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
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center mt-16">
            <div className="text-3xl text-white mb-1">{value.toFixed(1)}</div>
            <div className="text-sm text-slate-400">mph</div>
          </div>
        </div>
      </div>
    </div>
  );
}
