import { motion } from 'framer-motion';
import { Shield, Camera, Bell, User, Wifi, WifiOff, Activity } from 'lucide-react';
import { useClock } from '../../hooks/useDashboard';
import { SYSTEM_STATUS } from '../../services/mockData';

function Header() {
  const now = useClock();

  const formatDate = (d) =>
    d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const formatTime = (d) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 glass-card border-b border-border-dim"
    >
      {/* Top accent line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />

      <div className="px-4 lg:px-6 py-3">
        <div className="flex items-center justify-between gap-4">

          {/* ── Logo ── */}
          <motion.div
            className="flex items-center gap-3 shrink-0"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center glow-cyan">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-status-green border-2 border-bg-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-none text-glow-cyan">
                VisionGuard<span className="text-accent-cyan"> AI</span>
              </h1>
              <p className="text-[10px] text-text-secondary tracking-widest uppercase">Industrial Monitor</p>
            </div>
          </motion.div>

          {/* ── Centre: Date & Time ── */}
          <div className="hidden md:flex flex-col items-center">
            <div className="counter-text text-2xl font-bold text-accent-cyan text-glow-cyan">
              {formatTime(now)}
            </div>
            <div className="text-xs text-text-secondary">{formatDate(now)}</div>
          </div>

          {/* ── Right: Status Pills ── */}
          <div className="flex items-center gap-2 lg:gap-3">

            {/* System Online */}
            <motion.div
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold
                ${SYSTEM_STATUS.online
                  ? 'bg-status-green-dim/30 border-status-green/40 text-status-green'
                  : 'bg-status-red-dim/30 border-status-red/40 text-status-red'}`}
              animate={{ opacity: [1, 0.7, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {SYSTEM_STATUS.online ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              <span>{SYSTEM_STATUS.online ? 'Online' : 'Offline'}</span>
            </motion.div>

            {/* Cameras */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border-dim bg-bg-card text-xs text-text-secondary">
              <Camera className="w-3 h-3 text-accent-cyan" />
              <span className="font-mono text-text-primary">{SYSTEM_STATUS.connectedCameras}</span>
              <span className="hidden lg:inline">Cameras</span>
            </div>

            {/* Active Alarms */}
            <motion.div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold
                ${SYSTEM_STATUS.activeAlarms > 0
                  ? 'bg-status-red-dim/30 border-status-red/40 text-status-red'
                  : 'bg-bg-card border-border-dim text-text-secondary'}`}
              animate={SYSTEM_STATUS.activeAlarms > 0 ? { scale: [1, 1.04, 1] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Bell className={`w-3 h-3 ${SYSTEM_STATUS.activeAlarms > 0 ? 'text-status-red' : 'text-text-dim'}`} />
              <span className="font-mono">{SYSTEM_STATUS.activeAlarms}</span>
              <span className="hidden lg:inline">Alarms</span>
            </motion.div>

            {/* Activity indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border-dim bg-bg-card text-xs">
              <Activity className="w-3 h-3 text-accent-cyan" />
              <span className="text-text-secondary hidden lg:inline">Live</span>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-8 bg-border-dim" />

            {/* User Avatar */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-semibold text-text-primary">Operator</div>
                <div className="text-[10px] text-text-secondary">Admin</div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-border-bright/50 to-transparent" />
    </motion.header>
  );
}

export default Header;
