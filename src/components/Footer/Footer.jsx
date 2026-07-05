import { motion } from 'framer-motion';
import { Shield, Activity, Wifi, Copyright } from 'lucide-react';
import { SYSTEM_STATUS } from '../../services/mockData';
import { useClock } from '../../hooks/useDashboard';

function Footer() {
  const now = useClock();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-8 border-t border-border-dim bg-bg-secondary"
    >
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-border-bright/50 to-transparent" />

      <div className="px-4 lg:px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Logo + Version */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-text-primary">
                VisionGuard<span className="text-accent-cyan"> AI</span>
              </div>
              <div className="text-[10px] text-text-dim">v{SYSTEM_STATUS.version} · Industrial Monitoring Platform</div>
            </div>
          </div>

          {/* System Uptime */}
          <div className="flex items-center gap-4 text-xs text-text-dim">
            <div className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-status-green" />
              <span>Uptime: <span className="text-text-secondary font-mono">{SYSTEM_STATUS.uptime}</span></span>
            </div>
            <div className="w-px h-4 bg-border-dim hidden sm:block" />
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5 text-accent-cyan" />
              <span>System <span className="text-status-green font-semibold">Online</span></span>
            </div>
            <div className="w-px h-4 bg-border-dim hidden sm:block" />
            <div className="font-mono">
              {now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
            </div>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1.5 text-[10px] text-text-dim">
            <Copyright className="w-3 h-3" />
            <span>{now.getFullYear()} VisionGuard AI. All rights reserved.</span>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-4 pt-4 border-t border-border-dim/50 flex items-center justify-center gap-6 text-[10px] text-text-dim">
          <span>Industrial AI Monitoring</span>
          <span>·</span>
          <span>Real-Time Analytics</span>
          <span>·</span>
          <span>Safety Compliance</span>
          <span>·</span>
          <span>Quality Control</span>
        </div>
      </div>
    </motion.footer>
  );
}

export default Footer;
