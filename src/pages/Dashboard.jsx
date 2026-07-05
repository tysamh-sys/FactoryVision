import { motion } from 'framer-motion';
import Header from '../components/Header/Header';
import CameraGrid from '../components/CameraGrid/CameraGrid';
import ProductionDashboard from '../components/Production/ProductionDashboard';
import MachineStatus from '../components/Machine/MachineStatus';
import SafetyPanel from '../components/Safety/SafetyPanel';
import AlarmPanel from '../components/Alarms/AlarmPanel';
import EventLog from '../components/EventLog/EventLog';
import NotificationPanel from '../components/Notifications/NotificationPanel';
import StatisticsSection from '../components/Statistics/StatisticsSection';
import Footer from '../components/Footer/Footer';

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
};

function Section({ children, index = 0 }) {
  return (
    <motion.div
      custom={index}
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  );
}

function Dashboard() {
  return (
    <div className="min-h-screen bg-bg-primary grid-bg">
      <Header />

      <main className="px-4 lg:px-6 py-6 space-y-8 max-w-[1920px] mx-auto">

        {/* Camera Monitoring */}
        <Section index={0}>
          <CameraGrid />
        </Section>

        {/* Production Dashboard */}
        <Section index={1}>
          <ProductionDashboard />
        </Section>

        {/* Machine Status + Safety Panel side-by-side */}
        <Section index={2}>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <MachineStatus />
            <SafetyPanel />
          </div>
        </Section>

        {/* Alarm Panel (full width) */}
        <Section index={3}>
          <AlarmPanel />
        </Section>

        {/* Event Log + Notifications */}
        <Section index={4}>
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <EventLog />
            </div>
            <div>
              <NotificationPanel />
            </div>
          </div>
        </Section>

        {/* Statistics */}
        <Section index={5}>
          <StatisticsSection />
        </Section>

      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;
