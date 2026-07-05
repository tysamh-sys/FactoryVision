import { motion } from 'framer-motion';
import { Bell, Package, Settings, User, PawPrint, AlertOctagon, Play, CheckCircle, WifiOff, XCircle } from 'lucide-react';
import { NOTIFICATIONS } from '../../services/mockData';

const NOTIF_CONFIG = {
  production: { icon: Package, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10 border-accent-cyan/20' },
  machine: { icon: Settings, color: 'text-accent-blue', bg: 'bg-accent-blue/10 border-accent-blue/20' },
  human: { icon: User, color: 'text-status-orange', bg: 'bg-status-orange/10 border-status-orange/20' },
  animal: { icon: PawPrint, color: 'text-status-orange', bg: 'bg-status-orange/10 border-status-orange/20' },
  emergency: { icon: AlertOctagon, color: 'text-status-red', bg: 'bg-status-red/10 border-status-red/20' },
  quality: { icon: XCircle, color: 'text-status-red', bg: 'bg-status-red/10 border-status-red/20' },
  connection: { icon: WifiOff, color: 'text-text-dim', bg: 'bg-bg-card border-border-dim' },
};

function NotificationItem({ notif, index }) {
  const cfg = NOTIF_CONFIG[notif.type] || NOTIF_CONFIG.connection;
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`flex items-start gap-3 p-3 rounded-lg border transition-colors hover:bg-bg-card-hover cursor-pointer ${
        !notif.read ? 'bg-bg-card border-border-bright/40' : 'bg-bg-primary/20 border-transparent'
      }`}
    >
      <div className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
        <Icon className={`w-4 h-4 ${cfg.color}`} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs font-semibold ${!notif.read ? 'text-text-primary' : 'text-text-secondary'}`}>
            {notif.title}
          </span>
          <span className="text-[10px] text-text-dim shrink-0">{notif.time}</span>
        </div>
        <p className="text-[11px] text-text-dim mt-0.5 truncate">{notif.message}</p>
      </div>

      {!notif.read && (
        <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan mt-1 flex-shrink-0" />
      )}
    </motion.div>
  );
}

function NotificationPanel() {
  const unread = NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 mb-4"
      >
        <Bell className="w-5 h-5 text-accent-cyan" />
        <h2 className="text-lg font-bold text-text-primary">Notifications</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-border-bright/50 to-transparent ml-2" />
        {unread > 0 && (
          <span className="text-xs font-bold text-white bg-accent-blue px-2 py-0.5 rounded-full">
            {unread} new
          </span>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-xl border border-border-dim overflow-hidden"
      >
        <div className="divide-y divide-border-dim/30 max-h-96 overflow-y-auto p-2 space-y-1">
          {NOTIFICATIONS.map((notif, i) => (
            <NotificationItem key={notif.id} notif={notif} index={i} />
          ))}
        </div>

        <div className="px-4 py-3 border-t border-border-dim bg-bg-primary/30 flex items-center justify-between">
          <span className="text-[10px] text-text-dim">{unread} unread notifications</span>
          <button className="text-[10px] text-accent-cyan hover:text-accent-cyan-light transition-colors">
            Mark all read →
          </button>
        </div>
      </motion.div>
    </section>
  );
}

export default NotificationPanel;
