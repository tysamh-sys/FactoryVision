import { motion, AnimatePresence } from 'framer-motion';
import { Siren, AlertOctagon, Clock, Cpu, Power, BellRing } from 'lucide-react';
import { ACTIVE_ALARM } from '../../services/mockData';

function AlarmPanel() {
  const alarm = ACTIVE_ALARM;

  if (!alarm.active) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card rounded-xl border border-border-dim p-6 flex items-center justify-center gap-3"
      >
        <div className="w-3 h-3 rounded-full bg-status-green" />
        <span className="text-text-secondary">No active alarms</span>
      </motion.div>
    );
  }

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 mb-4"
      >
        <BellRing className="w-5 h-5 text-status-red" />
        <h2 className="text-lg font-bold text-text-primary">Alarm Panel</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-status-red/50 to-transparent ml-2" />
        <motion.span
          className="text-xs font-bold text-status-red bg-status-red-dim/30 border border-status-red/40 px-2 py-0.5 rounded-full"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          ACTIVE
        </motion.span>
      </motion.div>

      {/* Flashing alarm banner */}
      <motion.div
        className="alarm-flash rounded-xl border border-status-red/60 overflow-hidden"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Top flashing bar */}
        <motion.div
          className="h-1.5 bg-status-red"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />

        <div className="p-5">
          {/* Alarm header */}
          <div className="flex items-start gap-4 mb-4">
            <motion.div
              animate={{ rotate: [0, -15, 15, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
              className="w-12 h-12 rounded-xl bg-status-red/20 border border-status-red/40 flex items-center justify-center flex-shrink-0"
            >
              <Siren className="w-6 h-6 text-status-red" />
            </motion.div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono text-text-dim">{alarm.id}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                  alarm.severity === 'critical' ? 'bg-status-red/20 text-status-red border border-status-red/40' :
                  'bg-status-orange/20 text-status-orange border border-status-orange/40'
                }`}>{alarm.severity}</span>
              </div>
              <motion.h3
                className="text-lg font-black text-status-red text-glow-red"
                animate={{ opacity: [1, 0.7, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                {alarm.title}
              </motion.h3>
            </div>
            <AlertOctagon className="w-6 h-6 text-status-red animate-pulse" />
          </div>

          {/* Description */}
          <p className="text-sm text-text-secondary bg-bg-primary/40 rounded-lg p-3 border border-border-dim mb-4 leading-relaxed">
            {alarm.description}
          </p>

          {/* Details Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-card rounded-lg p-3 border border-border-dim">
              <div className="flex items-center gap-1.5 mb-1">
                <Clock className="w-3 h-3 text-status-red" />
                <span className="text-[10px] text-text-dim uppercase">Time</span>
              </div>
              <div className="font-mono text-sm font-bold text-text-primary">{alarm.time}</div>
            </div>

            <div className="glass-card rounded-lg p-3 border border-border-dim">
              <div className="flex items-center gap-1.5 mb-1">
                <Cpu className="w-3 h-3 text-status-red" />
                <span className="text-[10px] text-text-dim uppercase">Machine</span>
              </div>
              <div className="text-xs font-bold text-text-primary truncate">{alarm.machine}</div>
            </div>

            <div className="glass-card rounded-lg p-3 border border-border-dim">
              <div className="flex items-center gap-1.5 mb-1">
                <Power className="w-3 h-3 text-status-red" />
                <span className="text-[10px] text-text-dim uppercase">E-Stop</span>
              </div>
              <div className={`text-xs font-bold ${alarm.emergencyStop ? 'text-status-red' : 'text-status-green'}`}>
                {alarm.emergencyStop ? 'ACTIVE' : 'Clear'}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom flashing bar */}
        <motion.div
          className="h-1.5 bg-status-red"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}

export default AlarmPanel;
