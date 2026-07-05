import { motion } from 'framer-motion';
import { Camera, WifiOff, Cpu, Zap, Circle } from 'lucide-react';

const stateColors = {
  'Normal Operation': 'text-status-green',
  'Human Detected': 'text-status-orange',
  'Defect Detected': 'text-status-red',
  'Animal Detected': 'text-status-orange',
  'No Signal': 'text-text-dim',
};

const statusDotColor = {
  connected: 'bg-status-green',
  disconnected: 'bg-status-red animate-pulse-fast',
};

function CameraCard({ camera, index }) {
  const isConnected = camera.status === 'connected';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.01, y: -2 }}
      className="glass-card rounded-xl overflow-hidden group"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-dim">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-accent-cyan" />
          <div>
            <div className="text-sm font-semibold text-text-primary">{camera.name}</div>
            <div className="text-[10px] text-text-secondary uppercase tracking-wider">{camera.location}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`status-dot ${statusDotColor[camera.status]}`} />
          <span className={`text-[10px] font-medium uppercase ${isConnected ? 'text-status-green' : 'text-status-red'}`}>
            {camera.status}
          </span>
        </div>
      </div>

      {/* Video Feed Area */}
      <div className="relative aspect-video bg-[#060a14] overflow-hidden">
        {isConnected ? (
          <>
            {/* Simulated video feed */}
            <div className="absolute inset-0 grid-bg opacity-30" />

            {/* Corner brackets — CCTV style */}
            {['top-2 left-2 border-t-2 border-l-2', 'top-2 right-2 border-t-2 border-r-2',
              'bottom-2 left-2 border-b-2 border-l-2', 'bottom-2 right-2 border-b-2 border-r-2'].map((cls, i) => (
              <div key={i} className={`absolute w-5 h-5 ${cls} border-accent-cyan/70`} />
            ))}

            {/* Scan line animation */}
            <div className="scan-line" />

            {/* Center AI detection box */}
            <motion.div
              className="absolute inset-8 border border-accent-cyan/30 rounded"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-12 border border-status-green/20 rounded"
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            />

            {/* FPS + Resolution badge */}
            <div className="absolute top-3 left-3 flex gap-2">
              <span className="bg-black/60 text-accent-cyan text-[9px] font-mono px-1.5 py-0.5 rounded">
                {camera.fps} FPS
              </span>
              <span className="bg-black/60 text-text-secondary text-[9px] font-mono px-1.5 py-0.5 rounded">
                {camera.resolution}
              </span>
            </div>

            {/* REC indicator */}
            <div className="absolute top-3 right-3 flex items-center gap-1">
              <motion.div
                className="w-2 h-2 rounded-full bg-status-red"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className="text-[9px] font-bold text-status-red">REC</span>
            </div>

            {/* State label */}
            <div className="absolute bottom-3 left-3">
              <span className={`text-xs font-semibold ${stateColors[camera.currentState] || 'text-text-secondary'} bg-black/60 px-2 py-0.5 rounded`}>
                ● {camera.currentState}
              </span>
            </div>

            {/* Simulated gradient "image" */}
            <div className={`absolute inset-0 opacity-10 ${
              camera.id === 1 ? 'bg-gradient-to-br from-blue-900 via-transparent to-cyan-900' :
              camera.id === 2 ? 'bg-gradient-to-br from-orange-900 via-transparent to-yellow-900' :
              'bg-gradient-to-br from-purple-900 via-transparent to-blue-900'
            }`} />
          </>
        ) : (
          /* No Signal Placeholder */
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div className="grid-bg absolute inset-0 opacity-10" />
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <WifiOff className="w-10 h-10 text-text-dim" />
            </motion.div>
            <div className="text-center">
              <div className="text-sm font-bold text-text-dim uppercase tracking-widest">No Signal</div>
              <div className="text-[10px] text-text-dim mt-1">Connection Interrupted</div>
            </div>
            {/* Static noise effect */}
            <div className="absolute inset-0 opacity-5"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
                backgroundSize: '150px' }} />
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="px-4 py-3 flex items-center justify-between border-t border-border-dim bg-bg-primary/30">
        <div className="flex items-center gap-1.5 text-[10px]">
          <Cpu className="w-3 h-3 text-accent-cyan" />
          <span className="text-text-secondary font-mono">{camera.aiModel}</span>
        </div>
        {isConnected && (
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex items-center gap-1"
          >
            <Zap className="w-3 h-3 text-accent-cyan" />
            <span className="text-[10px] text-accent-cyan font-medium">AI Active</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default CameraCard;
