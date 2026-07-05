import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { BarChart2 } from 'lucide-react';
import {
  STATS_PRODUCTION_HOURLY,
  STATS_ALARM_FREQUENCY,
  STATS_MACHINE_UPTIME,
  STATS_REJECTED,
} from '../../services/mockData';

const ChartTooltip = ({ active, payload, label, unit = '' }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card border border-border-bright rounded-lg px-3 py-2 text-xs">
        <div className="text-text-secondary mb-1">{label}</div>
        <div className="font-bold font-mono" style={{ color: payload[0]?.color || '#06b6d4' }}>
          {payload[0]?.value}{unit}
        </div>
      </div>
    );
  }
  return null;
};

function ChartCard({ title, subtitle, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card rounded-xl border border-border-dim p-5"
    >
      <div className="mb-4">
        <h3 className="text-sm font-bold text-text-primary">{title}</h3>
        <p className="text-xs text-text-secondary">{subtitle}</p>
      </div>
      {children}
    </motion.div>
  );
}

function StatisticsSection() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 mb-4"
      >
        <BarChart2 className="w-5 h-5 text-accent-cyan" />
        <h2 className="text-lg font-bold text-text-primary">Statistics</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-border-bright/50 to-transparent ml-2" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Production Per Hour */}
        <ChartCard
          title="Production Per Hour"
          subtitle="Units produced each hour today"
          delay={0}
        >
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={STATS_PRODUCTION_HOURLY} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.5)" />
              <XAxis dataKey="hour" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip unit=" units" />} />
              <Bar dataKey="units" radius={[4, 4, 0, 0]}>
                {STATS_PRODUCTION_HOURLY.map((entry, i) => (
                  <Cell key={i}
                    fill={entry.units > 420 ? '#22c55e' : entry.units > 380 ? '#06b6d4' : '#1d6fe8'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Alarm Frequency */}
        <ChartCard
          title="Alarm Frequency"
          subtitle="Alarms triggered per day this week"
          delay={0.1}
        >
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={STATS_ALARM_FREQUENCY} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.5)" />
              <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip unit=" alarms" />} />
              <Bar dataKey="alarms" radius={[4, 4, 0, 0]}>
                {STATS_ALARM_FREQUENCY.map((entry, i) => (
                  <Cell key={i}
                    fill={entry.alarms > 3 ? '#ef4444' : entry.alarms > 1 ? '#f97316' : '#22c55e'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Machine Uptime */}
        <ChartCard
          title="Machine Uptime"
          subtitle="Weekly uptime percentage over past 6 weeks"
          delay={0.2}
        >
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={STATS_MACHINE_UPTIME} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="uptimeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.5)" />
              <XAxis dataKey="week" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[85, 100]} tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip unit="%" />} />
              <Area type="monotone" dataKey="uptime" stroke="#22c55e" strokeWidth={2.5}
                fill="url(#uptimeGradient)"
                dot={{ r: 4, fill: '#22c55e', stroke: '#0a0e1a', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#22c55e' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Rejected Products */}
        <ChartCard
          title="Rejected Products"
          subtitle="Defective items flagged per hour"
          delay={0.3}
        >
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={STATS_REJECTED} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="rejectedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.5)" />
              <XAxis dataKey="hour" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip unit=" items" />} />
              <Area type="monotone" dataKey="rejected" stroke="#ef4444" strokeWidth={2}
                fill="url(#rejectedGradient)"
                dot={false}
                activeDot={{ r: 4, fill: '#ef4444', stroke: '#0a0e1a', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </section>
  );
}

export default StatisticsSection;
