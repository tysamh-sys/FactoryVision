import { motion, AnimatePresence } from 'framer-motion';
import { Settings, AlertOctagon, Square, Activity, Thermometer, Gauge } from 'lucide-react';
import { useMachineStateCycle, useRealtimeValue } from '../../hooks/useDashboard';
import { MACHINE_STATUS, MACHINE_STATES } from '../../services/mockData';

// Animated gear SVG
function Gear({ size = 60, cx = 50, cy = 50, teeth = 8, reverse = false, color = '#06b6d4' }) {
  const innerR = size * 0.3;
  const outerR = size * 0.48;
  const toothH = size * 0.12;
  const toothW = size * 0.12;

  return (
    <motion.svg
      width={size} height={size} viewBox={`0 0 100 100`}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration: reverse ? 5 : 3, repeat: Infinity, ease: 'linear' }}
      style={{ filter: `drop-shadow(0 0 6px ${color}55)` }}
    >
      <circle cx={50} cy={50} r={innerR} fill="none" stroke={color} strokeWidth="2" opacity="0.6" />
      <circle cx={50} cy={50} r={innerR * 0.45} fill={color} opacity="0.4" />
      {Array.from({ length: teeth }).map((_, i) => {
        const angle = (i / teeth) * 2 * Math.PI;
        const x1 = 50 + outerR * Math.cos(angle);
        const y1 = 50 + outerR * Math.sin(angle);
        const x2 = 50 + (outerR + toothH) * Math.cos(angle - toothW / outerR);
        const y2 = 50 + (outerR + toothH) * Math.sin(angle - toothW / outerR);
        const x3 = 50 + (outerR + toothH) * Math.cos(angle + toothW / outerR);
        const y3 = 50 + (outerR + toothH) * Math.sin(angle + toothW / outerR);
        const x4 = 50 + outerR * Math.cos(angle + toothW * 1.5 / outerR);
        const y4 = 50 + outerR * Math.sin(angle + toothW * 1.5 / outerR);
        return (
          <polygon key={i}
            points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`}
            fill={color} opacity="0.8"
          />
        );
      })}
      <path
        d={`M ${50 + outerR * Math.cos(0)},${50} A ${outerR},${outerR} 0 1 1 ${50 + outerR * Math.cos(0.01)},${50}`}
        fill="none" stroke={color} strokeWidth="2" opacity="0.4"
      />
    </motion.svg>
  );
}

const STATE_CONFIG = {
  running: {
    label: 'Running',
    color: '#22c55e',
    bg: 'border-status-green/40 bg-status-green-dim/20',
    icon: Activity,
    glow: 'glow-green',
    description: 'All systems operational',
  },
  stopped: {
    label: 'Stopped',
    color: '#94a3b8',
    bg: 'border-border-dim bg-bg-card',
    icon: Square,
    glow: '',
    description: 'Machine halted — standby mode',
  },
  emergency: {
    label: 'Emergency Stop',
    color: '#ef4444',
    bg: 'border-status-red/60 bg-status-red-dim/30',
    icon: AlertOctagon,
    glow: 'glow-red',
    description: 'EMERGENCY STOP ACTIVATED',
  },
};

function MachineStatus() {
  const currentState = useMachineStateCycle(MACHINE_STATES, 9000);
  const cfg = STATE_CONFIG[currentState];
  const StateIcon = cfg.icon;
  const liveRPM = useRealtimeValue(currentState === 'running' ? MACHINE_STATUS.rpm : 0, 30, 2000);
  const liveTemp = useRealtimeValue(MACHINE_STATUS.temperature, 1.5, 3000);

  const isRunning = currentState === 'running';
  const isEmergency = currentState === 'emergency';

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 mb-4"
      >
        <Settings className="w-5 h-5 text-accent-cyan" />
        <h2 className="text-lg font-bold text-text-primary">Machine Status</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-border-bright/50 to-transparent ml-2" />
      </motion.div>

      <motion.div
        layout
        className={`glass-card rounded-xl border ${cfg.bg} overflow-hidden ${cfg.glow}`}
      >
        {/* Emergency flash overlay */}
        <AnimatePresence>
          {isEmergency && (
            <motion.div
              className="absolute inset-0 bg-status-red/10 rounded-xl z-0 pointer-events-none"
              animate={{ opacity: [0.1, 0.4, 0.1] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
          )}
        </AnimatePresence>

        <div className="p-6 relative">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-text-primary">{MACHINE_STATUS.name}</h3>
              <p className="text-xs text-text-secondary">Last maintenance: {MACHINE_STATUS.lastMaintenance}</p>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentState}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border ${cfg.bg}`}
              >
                {isEmergency ? (
                  <motion.div animate={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 0.5, repeat: Infinity }}>
                    <StateIcon className="w-4 h-4" style={{ color: cfg.color }} />
                  </motion.div>
                ) : (
                  <StateIcon className="w-4 h-4" style={{ color: cfg.color }} />
                )}
                <span className="text-sm font-bold" style={{ color: cfg.color }}>{cfg.label}</span>
                {isEmergency && (
                  <motion.span
                    className="text-xs text-status-red font-mono"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >⚠</motion.span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Machine Visual */}
          <div className="flex items-center justify-center gap-6 mb-6">
            {/* Large gear */}
            <AnimatePresence mode="wait">
              {isRunning ? (
                <Gear key="gear1" size={80} color="#06b6d4" />
              ) : isEmergency ? (
                <motion.div
                  key="emergency-gear"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  <Gear key="gear-e" size={80} color="#ef4444" />
                </motion.div>
              ) : (
                <motion.div key="stopped-gear" style={{ filter: 'grayscale(1) brightness(0.3)' }}>
                  <svg width={80} height={80} viewBox="0 0 100 100">
                    <circle cx={50} cy={50} r={22} fill="none" stroke="#475569" strokeWidth="2" />
                    <circle cx={50} cy={50} r={10} fill="#475569" opacity="0.4" />
                    {Array.from({ length: 8 }).map((_, i) => {
                      const angle = (i / 8) * 2 * Math.PI;
                      const x1 = 50 + 34 * Math.cos(angle);
                      const y1 = 50 + 34 * Math.sin(angle);
                      return <circle key={i} cx={x1} cy={y1} r={4} fill="#475569" opacity="0.6" />;
                    })}
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Small gear */}
            <AnimatePresence>
              {isRunning && <Gear key="gear2" size={50} color="#1d6fe8" reverse />}
            </AnimatePresence>

            {/* State description */}
            <div className="flex-1 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentState}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="text-2xl font-bold mb-1" style={{ color: cfg.color }}>
                    {cfg.label.toUpperCase()}
                  </div>
                  <div className="text-xs text-text-secondary">{cfg.description}</div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Gauge, label: 'RPM', value: isRunning ? Math.round(liveRPM) : 0, unit: '', color: '#06b6d4' },
              { icon: Thermometer, label: 'Temp', value: liveTemp.toFixed(1), unit: '°C', color: isRunning ? '#22c55e' : '#475569' },
              { icon: Activity, label: 'Pressure', value: isRunning ? MACHINE_STATUS.pressure : 0, unit: 'bar', color: '#1d6fe8' },
            ].map((m) => (
              <div key={m.label} className="glass-card rounded-lg p-3 border border-border-dim text-center">
                <m.icon className="w-4 h-4 mx-auto mb-1" style={{ color: m.color }} />
                <div className="counter-text text-lg font-bold" style={{ color: m.color }}>
                  {m.value}{m.unit}
                </div>
                <div className="text-[10px] text-text-dim uppercase tracking-wider">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default MachineStatus;
