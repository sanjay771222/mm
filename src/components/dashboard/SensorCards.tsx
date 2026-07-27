import { motion } from 'framer-motion';
import { Wifi, BatteryFull, Thermometer, Signal, Cpu, MemoryStick, Gauge, Radio, Bell, Activity } from 'lucide-react';
import { GlassCard, Badge, ProgressBar, SectionHeading } from '@/components/ui';
import { type SensorReading, type DeviceHealth, type AlertLevel, LEVEL_META } from '@/lib/sensor';

/* ---------- Real-time sensor data ---------- */
export function SensorData({ reading }: { reading: SensorReading }) {
  const items = [
    { icon: Activity, label: 'ESP32 Status', value: 'Online', color: '#22c55e' },
    { icon: Wifi, label: 'WiFi Strength', value: `${reading.wifiStrength.toFixed(0)}%`, color: '#22d3ee' },
    { icon: Gauge, label: 'Ultrasonic Distance', value: `${reading.distance.toFixed(1)} cm`, color: '#38bdf8' },
    { icon: BatteryFull, label: 'Battery Voltage', value: `${reading.batteryVoltage.toFixed(2)} V`, color: '#22c55e' },
    { icon: BatteryFull, label: 'Battery Percentage', value: `${reading.batteryPercentage.toFixed(0)}%`, color: '#22c55e' },
    { icon: Thermometer, label: 'Temperature', value: `${reading.temperature.toFixed(1)}°C`, color: '#f97316' },
    { icon: Signal, label: 'Signal Strength', value: `${reading.signalStrength} dBm`, color: '#818cf8' },
    { icon: Clock, label: 'Last Updated', value: new Date(reading.timestamp).toLocaleTimeString(), color: '#e2e8f0' },
  ];
  return (
    <GlassCard className="p-6">
      <SectionHeading title="Real-Time Sensor Data" subtitle="Live telemetry stream" icon={<Activity className="w-5 h-5" />} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-4 rounded-xl glass-light"
          >
            <div className="flex items-center gap-2 text-xs text-slate-400"><it.icon className="w-4 h-4" style={{ color: it.color }} />{it.label}</div>
            <p className="mt-2 text-lg font-mono-tech" style={{ color: it.color }}>{it.value}</p>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}

function Clock(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

/* ---------- Device Health ---------- */
export function DeviceHealthCard({ health, reading, level }: { health: DeviceHealth; reading: SensorReading; level: AlertLevel }) {
  return (
    <GlassCard className="p-6">
      <SectionHeading title="Device Health" subtitle="ESP32 subsystem diagnostics" icon={<Cpu className="w-5 h-5" />} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* ESP32 */}
        <HealthGroup title="ESP32" icon={<Cpu className="w-4 h-4" />}>
          <HealthBar label="CPU" value={health.cpu} suffix="%" color="#22d3ee" />
          <HealthBar label="Memory" value={health.memory} suffix="%" color="#38bdf8" />
          <HealthBar label="WiFi" value={health.wifi} suffix="%" color="#818cf8" />
          <HealthRow label="Sensor" value={health.sensorOk ? 'OK' : 'Fault'} color={health.sensorOk ? '#22c55e' : '#ef4444'} />
          <HealthRow label="Calibration" value={`${health.calibration.toFixed(1)}%`} color="#22c55e" />
        </HealthGroup>

        {/* Battery */}
        <HealthGroup title="Battery" icon={<BatteryFull className="w-4 h-4" />}>
          <HealthBar label="Voltage" value={(reading.batteryVoltage / 4.25) * 100} suffix="V" display={`${reading.batteryVoltage.toFixed(2)} V`} color="#22c55e" />
          <HealthBar label="Charge" value={reading.batteryPercentage} suffix="%" color="#22c55e" />
          <HealthRow label="Charging" value={health.charging ? 'Yes' : 'No'} color={health.charging ? '#22c55e' : '#eab308'} />
          <HealthRow label="Remaining" value={`${health.remainingTime.toFixed(1)} h`} color="#38bdf8" />
        </HealthGroup>

        {/* GSM */}
        <HealthGroup title="GSM" icon={<Radio className="w-4 h-4" />}>
          <HealthRow label="Connected" value={health.gsmConnected ? 'Yes' : 'No'} color={health.gsmConnected ? '#22c55e' : '#ef4444'} />
          <HealthBar label="Signal" value={health.gsmSignal} suffix="%" color="#22d3ee" />
          <HealthRow label="SMS Ready" value={health.smsReady ? 'Yes' : 'No'} color={health.smsReady ? '#22c55e' : '#ef4444'} />
        </HealthGroup>

        {/* Buzzer */}
        <HealthGroup title="Buzzer" icon={<Bell className="w-4 h-4" />}>
          <HealthRow label="Ready" value={health.buzzerReady ? 'Yes' : 'No'} color={health.buzzerReady ? '#22c55e' : '#ef4444'} />
          <BuzzerStatus level={level} />
        </HealthGroup>
      </div>
    </GlassCard>
  );
}

function HealthGroup({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="p-4 rounded-xl glass-light">
      <div className="flex items-center gap-2 text-sm font-medium text-white mb-3">{icon}{title}</div>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}
function HealthBar({ label, value, suffix, color, display }: { label: string; value: number; suffix?: string; color: string; display?: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-slate-400 mb-1">
        <span>{label}</span><span className="font-mono-tech">{display ?? `${value.toFixed(0)}${suffix}`}</span>
      </div>
      <ProgressBar value={value} color={color} height={5} />
    </div>
  );
}
function HealthRow({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-slate-400">{label}</span>
      <span className="font-mono-tech" style={{ color }}>{value}</span>
    </div>
  );
}

function BuzzerStatus({ level }: { level: AlertLevel }) {
  const state = level === 'critical' ? 'Continuous Alarm' : level === 'high' || level === 'warning' ? 'Warning' : 'Silent';
  const color = LEVEL_META[level].hex;
  return (
    <div className="flex items-center gap-2 pt-1">
      <div className={`grid place-items-center w-9 h-9 rounded-lg ${level === 'critical' ? 'buzzer-shake' : ''}`} style={{ background: `${color}22`, color }}>
        <Bell className="w-4 h-4" />
      </div>
      <div>
        <p className="text-xs text-slate-400">Status</p>
        <p className="text-sm font-medium" style={{ color }}>{state}</p>
      </div>
    </div>
  );
}
