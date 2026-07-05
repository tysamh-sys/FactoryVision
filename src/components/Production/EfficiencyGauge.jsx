import { motion } from 'framer-motion';

function EfficiencyGauge({ value = 87.3, size = 160 }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dash = (value / 100) * circumference * 0.75; // 270deg arc
  const gap = circumference - dash;

  const colorClass =
    value >= 90 ? '#22c55e' :
    value >= 70 ? '#06b6d4' :
    value >= 50 ? '#f97316' : '#ef4444';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="glass-card rounded-xl p-5 border border-border-dim flex flex-col items-center"
    >
      <h3 className="text-sm font-bold text-text-primary mb-4 self-start">Efficiency</h3>

      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 140 140">
          {/* Background arc */}
          <circle
            cx="70" cy="70" r={radius}
            fill="none"
            stroke="rgba(30,45,69,0.8)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${circumference * 0.75} ${circumference}`}
            strokeDashoffset={circumference * 0.125}
            transform="rotate(135 70 70)"
          />

          {/* Progress arc */}
          <motion.circle
            cx="70" cy="70" r={radius}
            fill="none"
            stroke={colorClass}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference - dash}`}
            strokeDashoffset={circumference * 0.125}
            transform="rotate(135 70 70)"
            initial={{ strokeDasharray: `0 ${circumference}` }}
            animate={{ strokeDasharray: `${dash} ${circumference - dash}` }}
            transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 6px ${colorClass}88)` }}
          />

          {/* Tick marks */}
          {[0, 25, 50, 75, 100].map((tick) => {
            const angle = (tick / 100) * 270 + 135;
            const rad = (angle * Math.PI) / 180;
            const x1 = 70 + 48 * Math.cos(rad);
            const y1 = 70 + 48 * Math.sin(rad);
            const x2 = 70 + 42 * Math.cos(rad);
            const y2 = 70 + 42 * Math.sin(rad);
            return (
              <line key={tick} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgba(71,85,105,0.6)" strokeWidth="1.5" />
            );
          })}

          {/* Center text */}
          <text x="70" y="65" textAnchor="middle" fill={colorClass}
            fontSize="22" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {value}%
          </text>
          <text x="70" y="82" textAnchor="middle" fill="#475569" fontSize="9" letterSpacing="2">
            EFFICIENCY
          </text>
        </svg>

        {/* Glowing dot at tip */}
        <motion.div
          className="absolute w-3 h-3 rounded-full"
          style={{
            backgroundColor: colorClass,
            boxShadow: `0 0 10px ${colorClass}`,
            top: '50%',
            left: '50%',
            transform: `rotate(${(value / 100) * 270 + 135}deg) translateX(${radius - 0}px) translateY(-50%)`,
            transformOrigin: '0 50%',
          }}
        />
      </div>

      {/* Labels */}
      <div className="flex justify-between w-full mt-2 px-4">
        <span className="text-[10px] text-text-dim">0%</span>
        <span className="text-[10px] text-text-dim">100%</span>
      </div>

      <div className={`mt-3 text-xs font-semibold ${value >= 90 ? 'text-status-green' : value >= 70 ? 'text-accent-cyan' : 'text-status-orange'}`}>
        {value >= 90 ? 'Excellent' : value >= 70 ? 'Good' : value >= 50 ? 'Average' : 'Low'}
      </div>
    </motion.div>
  );
}

export default EfficiencyGauge;
