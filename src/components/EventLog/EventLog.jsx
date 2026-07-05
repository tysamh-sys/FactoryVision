import { motion } from 'framer-motion';
import { ClipboardList, Circle } from 'lucide-react';
import { EVENT_LOG } from '../../services/mockData';

const STATUS_CONFIG = {
  alert: { dot: 'bg-status-red', text: 'text-status-red', label: 'Alert', bg: 'bg-status-red/10' },
  warning: { dot: 'bg-status-orange', text: 'text-status-orange', label: 'Warning', bg: 'bg-status-orange/10' },
  error: { dot: 'bg-status-red animate-pulse', text: 'text-status-red', label: 'Error', bg: 'bg-status-red/10' },
  success: { dot: 'bg-status-green', text: 'text-status-green', label: 'OK', bg: 'bg-status-green/10' },
  info: { dot: 'bg-accent-cyan', text: 'text-accent-cyan', label: 'Info', bg: 'bg-accent-cyan/10' },
};

function EventLog() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 mb-4"
      >
        <ClipboardList className="w-5 h-5 text-accent-cyan" />
        <h2 className="text-lg font-bold text-text-primary">Event Log</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-border-bright/50 to-transparent ml-2" />
        <span className="text-xs text-text-secondary bg-bg-card border border-border-dim px-2 py-1 rounded-full">
          {EVENT_LOG.length} Events
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-xl border border-border-dim overflow-hidden"
      >
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-2 px-4 py-3 border-b border-border-dim bg-bg-primary/50 text-[10px] text-text-dim uppercase tracking-widest">
          <div className="col-span-2">Time</div>
          <div className="col-span-2">Camera</div>
          <div className="col-span-6">Event</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        {/* Scrollable body */}
        <div className="max-h-72 overflow-y-auto">
          {EVENT_LOG.map((event, index) => {
            const s = STATUS_CONFIG[event.status] || STATUS_CONFIG.info;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="grid grid-cols-12 gap-2 px-4 py-3 border-b border-border-dim/50 hover:bg-bg-card-hover/50 transition-colors group"
              >
                <div className="col-span-2 font-mono text-xs text-text-dim">{event.time}</div>
                <div className="col-span-2 text-xs text-accent-cyan">{event.camera}</div>
                <div className="col-span-6 text-xs text-text-secondary group-hover:text-text-primary transition-colors truncate">
                  {event.event}
                </div>
                <div className="col-span-2 flex items-center justify-end gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                  <span className={`text-[10px] font-bold ${s.text}`}>{s.label}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-bg-primary/30 border-t border-border-dim">
          <p className="text-[10px] text-text-dim text-center">
            Showing latest {EVENT_LOG.length} events · Auto-updates every 5s
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default EventLog;
