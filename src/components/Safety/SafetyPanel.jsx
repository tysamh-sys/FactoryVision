import { motion } from 'framer-motion';
import { ShieldCheck, User, PawPrint, XCircle, Shield } from 'lucide-react';
import { SAFETY_CARDS } from '../../services/mockData';

const ICON_MAP = {
  safe: ShieldCheck,
  human: User,
  animal: PawPrint,
  quality: XCircle,
};

const STATUS_CONFIG = {
  Safe: { color: 'text-status-green', bg: 'bg-status-green-dim/20 border-status-green/30', glow: 'glow-green', pulse: 'bg-status-green' },
  Warning: { color: 'text-status-orange', bg: 'bg-status-orange-dim/20 border-status-orange/30', glow: 'glow-orange', pulse: 'bg-status-orange' },
  Alert: { color: 'text-status-red', bg: 'bg-status-red-dim/20 border-status-red/30', glow: 'glow-red', pulse: 'bg-status-red' },
  Inactive: { color: 'text-text-dim', bg: 'bg-bg-card border-border-dim', glow: '', pulse: 'bg-text-dim' },
};

function SafetyCard({ card, index }) {
  const Icon = ICON_MAP[card.type] || Shield;
  const s = STATUS_CONFIG[card.status] || STATUS_CONFIG.Inactive;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className={`glass-card rounded-xl border p-5 ${s.bg} ${s.glow} relative overflow-hidden`}
    >
      {/* Animated background */}
      {card.active && card.status !== 'Safe' && (
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{ opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ background: `radial-gradient(circle at 50% 0%, ${s.color.includes('green') ? '#22c55e' : s.color.includes('orange') ? '#f97316' : '#ef4444'}, transparent 70%)` }}
        />
      )}

      <div className="flex items-start gap-4">
        <div className={`w-14 h-14 rounded-xl border ${s.bg} flex items-center justify-center flex-shrink-0`}>
          <motion.div
            animate={card.active && card.status !== 'Inactive' ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Icon className={`w-7 h-7 ${s.color}`} />
          </motion.div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="font-bold text-text-primary text-sm truncate">{card.title}</h3>
            <div className="flex items-center gap-1.5 shrink-0">
              <motion.span
                className={`w-2 h-2 rounded-full ${s.pulse}`}
                animate={card.active ? { opacity: [1, 0.3, 1] } : { opacity: 0.3 }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              <span className={`text-[10px] font-bold uppercase tracking-wider ${s.color}`}>{card.status}</span>
            </div>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">{card.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function SafetyPanel() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 mb-4"
      >
        <Shield className="w-5 h-5 text-accent-cyan" />
        <h2 className="text-lg font-bold text-text-primary">Safety Panel</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-border-bright/50 to-transparent ml-2" />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SAFETY_CARDS.map((card, i) => (
          <SafetyCard key={card.id} card={card} index={i} />
        ))}
      </div>
    </section>
  );
}

export default SafetyPanel;
