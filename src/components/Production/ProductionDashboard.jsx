import { motion } from 'framer-motion';
import { Package, Zap, TrendingUp, Clock, AlertTriangle } from 'lucide-react';
import StatCard from './StatCard';
import ProductionChart from './ProductionChart';
import EfficiencyGauge from './EfficiencyGauge';
import { PRODUCTION_STATS } from '../../services/mockData';
import { useRealtimeValue } from '../../hooks/useDashboard';

function ProductionDashboard() {
  const liveSpeed = useRealtimeValue(PRODUCTION_STATS.speed, 2, 3000);
  const liveTotal = useRealtimeValue(PRODUCTION_STATS.totalToday, 0, 8000);

  const stats = [
    { icon: Package, label: 'Total Products Today', value: Math.round(liveTotal), unit: 'units', color: 'cyan', delay: 0 },
    { icon: Zap, label: 'Production Speed', value: liveSpeed, unit: 'pcs/min', color: 'blue', delay: 0.1 },
    { icon: Clock, label: 'Running Time', value: PRODUCTION_STATS.runningTime, color: 'green', delay: 0.2 },
    { icon: AlertTriangle, label: 'Downtime', value: PRODUCTION_STATS.downtime, color: 'orange', delay: 0.3 },
  ];

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-2 mb-4"
      >
        <TrendingUp className="w-5 h-5 text-accent-cyan" />
        <h2 className="text-lg font-bold text-text-primary">Production Dashboard</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-border-bright/50 to-transparent ml-2" />
        <div className="flex items-center gap-1.5 text-xs text-text-secondary bg-bg-card border border-border-dim px-2 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-status-green animate-pulse" />
          Live
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {stats.map((s, i) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Chart + Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <ProductionChart />
        </div>
        <div>
          <EfficiencyGauge value={PRODUCTION_STATS.efficiency} />
        </div>
      </div>
    </section>
  );
}

export default ProductionDashboard;
