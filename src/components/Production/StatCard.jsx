import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useDashboard';

// Separate component that always calls useCountUp — avoids conditional hook call
function AnimatedValue({ numericValue, prefix, unit }) {
  const animated = useCountUp(numericValue, 1200);
  return (
    <span>
      {prefix}{animated.toLocaleString()}
      {unit && <span className="text-sm font-normal text-text-secondary ml-1">{unit}</span>}
    </span>
  );
}

function StaticValue({ value, unit, prefix }) {
  return (
    <span>
      {prefix}{value}
      {unit && <span className="text-sm font-normal text-text-secondary ml-1">{unit}</span>}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, unit, color, delay = 0, prefix = '' }) {
  const strValue = String(value);
  const numericValue = parseFloat(strValue.replace(/[^0-9.]/g, '')) || 0;
  const isNumeric = !isNaN(numericValue) && !strValue.includes(':') && !strValue.includes('h');

  const colorMap = {
    cyan:   { text: 'text-accent-cyan',    bg: 'from-accent-cyan/10',    border: 'border-accent-cyan/30',    dotColor: '#06b6d4' },
    blue:   { text: 'text-accent-blue',    bg: 'from-accent-blue/10',    border: 'border-accent-blue/30',    dotColor: '#1d6fe8' },
    green:  { text: 'text-status-green',   bg: 'from-status-green/10',   border: 'border-status-green/30',   dotColor: '#22c55e' },
    orange: { text: 'text-status-orange',  bg: 'from-status-orange/10',  border: 'border-status-orange/30',  dotColor: '#f97316' },
    red:    { text: 'text-status-red',     bg: 'from-status-red/10',     border: 'border-status-red/30',     dotColor: '#ef4444' },
  };

  const c = colorMap[color] || colorMap.cyan;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.03, y: -3 }}
      className={`glass-card rounded-xl p-5 border ${c.border} bg-gradient-to-br ${c.bg} to-transparent relative overflow-hidden`}
    >
      {/* Background glow blob */}
      <div className={`absolute -top-4 -right-4 w-20 h-20 rounded-full ${c.bg} opacity-50 blur-xl`} />

      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-lg bg-bg-card border ${c.border} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${c.text}`} />
        </div>
        <motion.div
          className="w-2 h-2 rounded-full mt-1"
          style={{ backgroundColor: c.dotColor }}
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      <div className="space-y-1">
        <div className={`counter-text text-2xl font-bold ${c.text}`}>
          {isNumeric ? (
            <AnimatedValue numericValue={numericValue} prefix={prefix} unit={unit} />
          ) : (
            <StaticValue value={value} unit={unit} prefix={prefix} />
          )}
        </div>
        <div className="text-xs text-text-secondary font-medium uppercase tracking-wider">{label}</div>
      </div>
    </motion.div>
  );
}

export default StatCard;
