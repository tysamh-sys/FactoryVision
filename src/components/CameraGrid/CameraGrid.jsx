import { motion } from 'framer-motion';
import { Video } from 'lucide-react';
import CameraCard from './CameraCard';
import { CAMERAS } from '../../services/mockData';

function CameraGrid() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-2 mb-4"
      >
        <Video className="w-5 h-5 text-accent-cyan" />
        <h2 className="text-lg font-bold text-text-primary">Camera Monitoring</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-border-bright/50 to-transparent ml-2" />
        <span className="text-xs text-text-secondary bg-bg-card border border-border-dim px-2 py-1 rounded-full">
          {CAMERAS.filter(c => c.status === 'connected').length}/{CAMERAS.length} Active
        </span>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {CAMERAS.map((camera, index) => (
          <CameraCard key={camera.id} camera={camera} index={index} />
        ))}
      </div>
    </section>
  );
}

export default CameraGrid;
