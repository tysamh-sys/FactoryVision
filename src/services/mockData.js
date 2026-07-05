// Mock data for VisionGuard AI Dashboard
// Replace these with API calls when connecting to a backend

export const SYSTEM_STATUS = {
  online: true,
  version: '2.4.1',
  uptime: '14d 6h 32m',
  connectedCameras: 3,
  activeAlarms: 2,
};

export const CAMERAS = [
  {
    id: 1,
    name: 'Camera 1',
    location: 'Production Monitoring',
    status: 'connected',
    aiModel: 'ProductionNet v3.2',
    currentState: 'Normal Operation',
    fps: 30,
    resolution: '1920x1080',
  },
  {
    id: 2,
    name: 'Camera 2',
    location: 'Safety Zone',
    status: 'connected',
    aiModel: 'SafetyGuard v2.1',
    currentState: 'Human Detected',
    fps: 25,
    resolution: '1280x720',
  },
  {
    id: 3,
    name: 'Camera 3',
    location: 'Animal Detection',
    status: 'disconnected',
    aiModel: 'AnimalNet v1.5',
    currentState: 'No Signal',
    fps: 0,
    resolution: '1920x1080',
  },
  {
    id: 4,
    name: 'Camera 4',
    location: 'Quality Inspection',
    status: 'connected',
    aiModel: 'QualityAI v4.0',
    currentState: 'Defect Detected',
    fps: 60,
    resolution: '4K',
  },
];

export const PRODUCTION_STATS = {
  totalToday: 4872,
  speed: 23.4,
  efficiency: 87.3,
  runningTime: '10h 42m',
  downtime: '1h 18m',
  target: 5000,
};

export const PRODUCTION_CHART_DATA = [
  { time: '00:00', production: 280, target: 300 },
  { time: '01:00', production: 295, target: 300 },
  { time: '02:00', production: 310, target: 300 },
  { time: '03:00', production: 290, target: 300 },
  { time: '04:00', production: 275, target: 300 },
  { time: '05:00', production: 320, target: 300 },
  { time: '06:00', production: 335, target: 300 },
  { time: '07:00', production: 345, target: 300 },
  { time: '08:00', production: 380, target: 380 },
  { time: '09:00', production: 360, target: 380 },
  { time: '10:00', production: 390, target: 380 },
  { time: '11:00', production: 405, target: 380 },
  { time: '12:00', production: 350, target: 380 },
  { time: '13:00', production: 420, target: 400 },
  { time: '14:00', production: 435, target: 400 },
  { time: '15:00', production: 410, target: 400 },
  { time: '16:00', production: 445, target: 400 },
  { time: '17:00', production: 430, target: 400 },
  { time: '18:00', production: 390, target: 380 },
  { time: '19:00', production: 395, target: 380 },
];

export const MACHINE_STATES = ['running', 'stopped', 'emergency'];

export const MACHINE_STATUS = {
  state: 'running', // 'running' | 'stopped' | 'emergency'
  name: 'Assembly Line A',
  rpm: 1450,
  temperature: 72.4,
  pressure: 4.2,
  lastMaintenance: '2026-06-20',
};

export const SAFETY_CARDS = [
  {
    id: 'safe',
    type: 'safe',
    title: 'Zone Status',
    description: 'All safety zones are clear. No hazards detected in monitored areas.',
    status: 'Safe',
    active: true,
  },
  {
    id: 'human',
    type: 'human',
    title: 'Human Detected',
    description: 'Worker detected in Camera 2 safety zone. AI tracking active.',
    status: 'Warning',
    active: true,
  },
  {
    id: 'animal',
    type: 'animal',
    title: 'Animal Detection',
    description: 'Camera 3 offline. Last detection: 2h ago. Monitoring resumed.',
    status: 'Inactive',
    active: false,
  },
  {
    id: 'quality',
    type: 'quality',
    title: 'Quality Defect',
    description: 'Defect detected on production line. Item flagged for inspection.',
    status: 'Alert',
    active: true,
  },
];

export const ACTIVE_ALARM = {
  active: true,
  id: 'ALM-2024-001',
  title: 'QUALITY CONTROL FAILURE',
  description: 'Multiple defects detected on Assembly Line A. Quality threshold exceeded. Immediate inspection required.',
  time: '19:14:32',
  machine: 'Assembly Line A — Station 7',
  emergencyStop: false,
  severity: 'critical',
};

export const EVENT_LOG = [
  { id: 1, time: '19:22:11', camera: 'Camera 4', event: 'Defect detected on item #4872', status: 'alert' },
  { id: 2, time: '19:20:45', camera: 'Camera 2', event: 'Worker entered safety zone B', status: 'warning' },
  { id: 3, time: '19:18:30', camera: 'Camera 1', event: 'Production milestone: 4800 units', status: 'info' },
  { id: 4, time: '19:15:12', camera: 'Camera 3', event: 'Connection lost — signal timeout', status: 'error' },
  { id: 5, time: '19:14:32', camera: 'Camera 4', event: 'Quality threshold exceeded', status: 'alert' },
  { id: 6, time: '19:10:05', camera: 'Camera 1', event: 'Machine speed optimized to 23.4 ppm', status: 'info' },
  { id: 7, time: '19:05:58', camera: 'Camera 2', event: 'Worker cleared safety zone', status: 'success' },
  { id: 8, time: '18:58:22', camera: 'Camera 1', event: 'Production resumed after break', status: 'success' },
  { id: 9, time: '18:30:00', camera: 'System', event: 'Scheduled break — line paused', status: 'info' },
  { id: 10, time: '17:45:17', camera: 'Camera 4', event: 'QualityAI model updated to v4.0', status: 'info' },
  { id: 11, time: '16:32:44', camera: 'Camera 2', event: 'Emergency stop triggered (manual)', status: 'error' },
  { id: 12, time: '16:33:01', camera: 'System', event: 'Emergency stop reset — production resumed', status: 'success' },
  { id: 13, time: '15:10:29', camera: 'Camera 3', event: 'Animal detected near perimeter', status: 'warning' },
  { id: 14, time: '14:55:08', camera: 'Camera 1', event: 'Maintenance check completed', status: 'success' },
  { id: 15, time: '14:00:00', camera: 'System', event: 'Shift change — Afternoon crew', status: 'info' },
];

export const NOTIFICATIONS = [
  { id: 1, type: 'production', title: 'Production Milestone', message: '4800 units reached today', time: '2m ago', read: false },
  { id: 2, type: 'human', title: 'Human Detected', message: 'Worker in Camera 2 safety zone', time: '4m ago', read: false },
  { id: 3, type: 'quality', title: 'Quality Alert', message: 'Defect flagged on line A, station 7', time: '8m ago', read: false },
  { id: 4, type: 'connection', title: 'Camera Offline', message: 'Camera 3 lost signal', time: '11m ago', read: true },
  { id: 5, type: 'machine', title: 'Machine Running', message: 'Assembly Line A operating at 1450 RPM', time: '18m ago', read: true },
  { id: 6, type: 'animal', title: 'Animal Detected', message: 'Near perimeter — Camera 3', time: '32m ago', read: true },
  { id: 7, type: 'emergency', title: 'Emergency Stop', message: 'Manual stop triggered at 16:32', time: '2h ago', read: true },
  { id: 8, type: 'production', title: 'Production Resumed', message: 'Line A back online after break', time: '2h ago', read: true },
];

export const STATS_PRODUCTION_HOURLY = [
  { hour: '06', units: 315 },
  { hour: '07', units: 342 },
  { hour: '08', units: 378 },
  { hour: '09', units: 363 },
  { hour: '10', units: 392 },
  { hour: '11', units: 408 },
  { hour: '12', units: 355 },
  { hour: '13', units: 421 },
  { hour: '14', units: 437 },
  { hour: '15', units: 412 },
  { hour: '16', units: 448 },
  { hour: '17', units: 432 },
  { hour: '18', units: 393 },
  { hour: '19', units: 285 },
];

export const STATS_ALARM_FREQUENCY = [
  { day: 'Mon', alarms: 3 },
  { day: 'Tue', alarms: 1 },
  { day: 'Wed', alarms: 5 },
  { day: 'Thu', alarms: 2 },
  { day: 'Fri', alarms: 4 },
  { day: 'Sat', alarms: 0 },
  { day: 'Sun', alarms: 2 },
];

export const STATS_MACHINE_UPTIME = [
  { week: 'W1', uptime: 94 },
  { week: 'W2', uptime: 97 },
  { week: 'W3', uptime: 91 },
  { week: 'W4', uptime: 98 },
  { week: 'W5', uptime: 95 },
  { week: 'W6', uptime: 99 },
];

export const STATS_REJECTED = [
  { hour: '06', rejected: 4 },
  { hour: '07', rejected: 2 },
  { hour: '08', rejected: 6 },
  { hour: '09', rejected: 3 },
  { hour: '10', rejected: 1 },
  { hour: '11', rejected: 5 },
  { hour: '12', rejected: 8 },
  { hour: '13', rejected: 2 },
  { hour: '14', rejected: 7 },
  { hour: '15', rejected: 4 },
  { hour: '16', rejected: 3 },
  { hour: '17', rejected: 2 },
  { hour: '18', rejected: 5 },
  { hour: '19', rejected: 9 },
];
