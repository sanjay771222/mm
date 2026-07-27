import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Droplets, Brain, MapPin, Bell, MessageSquare, Users, Home, HeartPulse,
  UtensilsCrossed, LifeBuoy, BarChart3, Settings, Menu, X, Cloud, Sun, CloudRain,
  BatteryCharging, Wifi, ChevronLeft,
} from 'lucide-react';
import { GlassCard, Badge } from '@/components/ui';
import { useSensorStream, LEVEL_META } from '@/lib/sensor';
import { WaterMonitor, AiPrediction } from '@/components/dashboard/WaterMonitor';
import { SensorData, DeviceHealthCard } from '@/components/dashboard/SensorCards';
import { SmsAlert, EmergencyBanner } from '@/components/dashboard/SmsAlert';
import LiveMap from '@/components/dashboard/LiveMap';
import { ShelterModule, MedicalModule, FoodModule } from '@/components/dashboard/Resources';
import { HelpRequest } from '@/components/dashboard/HelpRequest';
import { VolunteersModule } from '@/components/dashboard/Volunteers';
import { Analytics } from '@/components/dashboard/Analytics';
import { ToastHost, useToastEngine } from '@/components/dashboard/Toasts';

type View =
  | 'overview' | 'live' | 'prediction' | 'map' | 'alerts' | 'sms'
  | 'volunteers' | 'shelters' | 'medical' | 'food' | 'help' | 'analytics' | 'settings';

const NAV: { id: View; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'live', label: 'Live Monitoring', icon: Droplets },
  { id: 'prediction', label: 'AI Prediction', icon: Brain },
  { id: 'map', label: 'Map', icon: MapPin },
  { id: 'alerts', label: 'Alerts', icon: Bell },
  { id: 'sms', label: 'SMS', icon: MessageSquare },
  { id: 'volunteers', label: 'Volunteers', icon: Users },
  { id: 'shelters', label: 'Shelters', icon: Home },
  { id: 'medical', label: 'Hospitals', icon: HeartPulse },
  { id: 'food', label: 'Food Relief', icon: UtensilsCrossed },
  { id: 'help', label: 'Help Request', icon: LifeBuoy },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Dashboard({ onExit }: { onExit: () => void }) {
  const [view, setView] = useState<View>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { reading, health, history, smsLog, level } = useSensorStream();
  const { toasts, dismiss } = useToastEngine(level, reading.batteryPercentage, reading.wifiStrength);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const meta = LEVEL_META[level];
  const critical = level === 'critical';

  return (
    <div className={`min-h-screen bg-navy-950 text-white ${critical ? 'critical-flash' : ''}`}>
      <ToastHost toasts={toasts} onDismiss={dismiss} />

      {/* ---------- Sidebar ---------- */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div className="fixed inset-0 bg-black/50 z-40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSidebarOpen(false)} />
        )}
      </AnimatePresence>

      <aside className={`fixed top-0 left-0 z-50 h-full w-64 glass-strong border-r border-white/10 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="h-16 flex items-center gap-2.5 px-5 border-b border-white/10">
          <div className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-flood-cyan to-flood-deep shadow-glow-cyan">
            <Droplets className="w-5 h-5 text-white" />
          </div>
          <span className="font-serif-premium italic text-lg text-white">FloodShield<span className="text-flood-cyan"> AI</span></span>
        </div>
        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100%-4rem)] no-scrollbar">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => { setView(n.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                view === n.id ? 'glass-light text-white border border-flood-cyan/30 shadow-glow-cyan' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <n.icon className="w-4 h-4" /> {n.label}
            </button>
          ))}
          <button onClick={onExit} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5 mt-2">
            <ChevronLeft className="w-4 h-4" /> Back to site
          </button>
        </nav>
      </aside>

      {/* ---------- Main ---------- */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 glass-nav h-16 flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 text-white" onClick={() => setSidebarOpen(true)}><Menu className="w-5 h-5" /></button>
            <div>
              <p className="text-sm font-medium text-white capitalize">{NAV.find((n) => n.id === view)?.label}</p>
              <p className="text-xs text-slate-400">Command Center · RVR-01</p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-300">
              <CloudRain className="w-4 h-4 text-flood-cyan" />
              <span>28°C · Rain</span>
            </div>
            <div className="hidden sm:block text-sm font-mono-tech text-slate-200">{now.toLocaleTimeString()}</div>
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass-light text-xs">
              <span className="h-2 w-2 rounded-full bg-flood-safe animate-pulse" />
              <span className="text-slate-200">Device</span>
            </div>
            <button className="relative p-2 rounded-lg glass-light text-slate-200 hover:text-white">
              <Bell className="w-4 h-4" />
              {toasts.length > 0 && <span className="absolute -top-1 -right-1 h-4 w-4 grid place-items-center text-[10px] rounded-full bg-flood-crit text-white">{toasts.length}</span>}
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-flood-cyan to-flood-deep grid place-items-center text-sm font-semibold">CC</div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 lg:p-6 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {view === 'overview' && <Overview reading={reading} health={health} history={history} smsLog={smsLog} level={level} setView={setView} />}
              {view === 'live' && (
                <>
                  <EmergencyBanner level={level} />
                  <WaterMonitor reading={reading} level={level} />
                  <SensorData reading={reading} />
                  <DeviceHealthCard health={health} reading={reading} level={level} />
                </>
              )}
              {view === 'prediction' && (
                <>
                  <EmergencyBanner level={level} />
                  <AiPrediction reading={reading} level={level} />
                  <WaterMonitor reading={reading} level={level} />
                </>
              )}
              {view === 'map' && <LiveMap />}
              {view === 'alerts' && (
                <>
                  <EmergencyBanner level={level} />
                  <WaterMonitor reading={reading} level={level} />
                  <SmsAlert smsLog={smsLog} level={level} />
                </>
              )}
              {view === 'sms' && <SmsAlert smsLog={smsLog} level={level} />}
              {view === 'volunteers' && <VolunteersModule />}
              {view === 'shelters' && <ShelterModule />}
              {view === 'medical' && <MedicalModule />}
              {view === 'food' && <FoodModule />}
              {view === 'help' && <HelpRequest />}
              {view === 'analytics' && <Analytics history={history} reading={reading} health={health} />}
              {view === 'settings' && <SettingsView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

/* ---------- Overview (command center) ---------- */
function Overview({ reading, health, history, smsLog, level, setView }: {
  reading: ReturnType<typeof useSensorStream>['reading'];
  health: ReturnType<typeof useSensorStream>['health'];
  history: ReturnType<typeof useSensorStream>['history'];
  smsLog: ReturnType<typeof useSensorStream>['smsLog'];
  level: ReturnType<typeof useSensorStream>['level'];
  setView: (v: View) => void;
}) {
  const meta = LEVEL_META[level];
  return (
    <>
      <EmergencyBanner level={level} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <QuickStat icon={<Droplets className="w-4 h-4" />} label="Water Level" value={`${reading.waterLevel.toFixed(1)} cm`} color={meta.hex} />
        <QuickStat icon={<BatteryCharging className="w-4 h-4" />} label="Battery" value={`${reading.batteryPercentage.toFixed(0)}%`} color="#22c55e" />
        <QuickStat icon={<Wifi className="w-4 h-4" />} label="WiFi" value={`${reading.wifiStrength.toFixed(0)}%`} color="#22d3ee" />
        <QuickStat icon={<Brain className="w-4 h-4" />} label="Risk Level" value={meta.label} color={meta.hex} />
      </div>
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <WaterMonitor reading={reading} level={level} />
          <AiPrediction reading={reading} level={level} />
        </div>
        <div className="space-y-5">
          <SensorData reading={reading} />
          <SmsAlert smsLog={smsLog} level={level} />
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        <DeviceHealthCard health={health} reading={reading} level={level} />
        <VolunteersModule />
      </div>
      <div className="flex flex-wrap gap-3 justify-center pt-2">
        <button onClick={() => setView('map')} className="px-5 py-2.5 rounded-xl glass-light text-sm text-white hover:shadow-glow-cyan">Open Live Map</button>
        <button onClick={() => setView('analytics')} className="px-5 py-2.5 rounded-xl glass-light text-sm text-white hover:shadow-glow-cyan">View Analytics</button>
        <button onClick={() => setView('help')} className="px-5 py-2.5 rounded-xl glass-light text-sm text-white hover:shadow-glow-cyan">Request Help</button>
      </div>
    </>
  );
}

function QuickStat({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <GlassCard className="p-4">
      <div className="flex items-center gap-2 text-xs text-slate-400">{icon}{label}</div>
      <p className="mt-2 text-xl font-semibold font-mono-tech" style={{ color }}>{value}</p>
    </GlassCard>
  );
}

function SettingsView() {
  return (
    <GlassCard className="p-6">
      <h2 className="text-xl font-semibold text-white mb-2">Settings</h2>
      <p className="text-sm text-slate-400 mb-6">Configure thresholds, integrations and alerts.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <Setting label="Safe Threshold" value="40 cm" />
        <Setting label="Warning Threshold" value="65 cm" />
        <Setting label="Critical Threshold" value="92 cm" />
        <Setting label="SMS Auto-Dispatch" value="Enabled" />
        <Setting label="REST API Endpoint" value="/api/sensor" />
        <Setting label="MQTT Topic" value="floodshield/rvr-01" />
        <Setting label="WebSocket URL" value="wss://stream.floodshield.ai" />
        <Setting label="Buzzer Mode" value="Auto" />
      </div>
    </GlassCard>
  );
}
function Setting({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl glass-light flex items-center justify-between">
      <span className="text-sm text-slate-300">{label}</span>
      <Badge color="cyan">{value}</Badge>
    </div>
  );
}
