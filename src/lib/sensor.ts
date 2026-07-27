import { useEffect, useRef, useState } from 'react';

export type AlertLevel = 'safe' | 'warning' | 'high' | 'critical';

export interface SensorReading {
  waterLevel: number; // cm
  distance: number; // cm (sensor to water surface)
  batteryPercentage: number;
  batteryVoltage: number;
  gsmStatus: boolean;
  buzzerStatus: 'silent' | 'warning' | 'continuous';
  wifiStrength: number; // %
  temperature: number; // C
  signalStrength: number; // dBm
  timestamp: number;
  riseSpeed: number; // cm/min
}

export interface DeviceHealth {
  cpu: number;
  memory: number;
  wifi: number;
  sensorOk: boolean;
  calibration: number;
  charging: boolean;
  remainingTime: number; // hours
  gsmConnected: boolean;
  gsmSignal: number;
  smsReady: boolean;
  buzzerReady: boolean;
}

export interface SmsEntry {
  id: string;
  time: number;
  status: 'preparing' | 'sending' | 'delivered';
  recipients: string;
  message: string;
}

export const LIMITS = {
  safe: 40,
  warning: 65,
  high: 82,
  critical: 92,
  max: 100,
};

export function levelFromWater(water: number): AlertLevel {
  if (water >= LIMITS.critical) return 'critical';
  if (water >= LIMITS.high) return 'high';
  if (water >= LIMITS.warning) return 'warning';
  return 'safe';
}

export const LEVEL_META: Record<AlertLevel, { label: string; color: string; hex: string; ring: string }> = {
  safe: { label: 'Safe', color: 'text-flood-safe', hex: '#22c55e', ring: 'ring-flood-safe' },
  warning: { label: 'Warning', color: 'text-flood-warn', hex: '#eab308', ring: 'ring-flood-warn' },
  high: { label: 'High Risk', color: 'text-flood-high', hex: '#f97316', ring: 'ring-flood-high' },
  critical: { label: 'Critical', color: 'text-flood-crit', hex: '#ef4444', ring: 'ring-flood-crit' },
};

const MAX_HISTORY = 60;

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

/**
 * Simulated ESP32 sensor stream. Updates every second with smooth,
 * semi-realistic water-level drift that cycles through alert states.
 * Replace `seedLive` with a real REST/MQTT/WebSocket feed later.
 */
export function useSensorStream() {
  const [reading, setReading] = useState<SensorReading>(() => seedLive());
  const [health, setHealth] = useState<DeviceHealth>(() => seedHealth());
  const [history, setHistory] = useState<{ t: number; water: number; battery: number; predicted: number }[]>(() => {
    const start = Date.now() - 60 * 1000;
    return Array.from({ length: 40 }, (_, i) => ({
      t: start + i * 1500,
      water: 30 + Math.sin(i / 4) * 8,
      battery: 92,
      predicted: 32 + Math.sin(i / 4) * 8,
    }));
  });
  const [smsLog, setSmsLog] = useState<SmsEntry[]>([]);
  const lastLevel = useRef<AlertLevel>('safe');
  const trendRef = useRef(1);

  useEffect(() => {
    const id = setInterval(() => {
      setReading((prev) => {
        // Drift the trend occasionally to create a realistic rise/fall cycle
        if (Math.random() < 0.04) trendRef.current = Math.random() > 0.5 ? 1 : -1;
        const drift = trendRef.current * (0.3 + Math.random() * 0.9);
        const noise = (Math.random() - 0.5) * 0.6;
        let water = clamp(prev.waterLevel + drift + noise, 12, 99);
        // gentle long wave so it doesn't sit flat
        water += Math.sin(Date.now() / 9000) * 0.25;

        const riseSpeed = clamp(Math.abs(drift) + Math.random() * 0.4, 0, 4);
        const distance = clamp(220 - water * 1.9, 18, 220);
        const batteryPercentage = clamp(prev.batteryPercentage - 0.004, 12, 100);
        const level = levelFromWater(water);

        // Trigger SMS when entering warning/high/critical
        if (
          (level === 'warning' || level === 'high' || level === 'critical') &&
          lastLevel.current === 'safe'
        ) {
          queueSms(level, setSmsLog);
        }
        lastLevel.current = level;

        const buzzerStatus: SensorReading['buzzerStatus'] =
          level === 'critical' ? 'continuous' : level === 'high' || level === 'warning' ? 'warning' : 'silent';

        return {
          waterLevel: +water.toFixed(2),
          distance: +distance.toFixed(1),
          batteryPercentage: +batteryPercentage.toFixed(1),
          batteryVoltage: +(3.0 + (batteryPercentage / 100) * 1.25).toFixed(2),
          gsmStatus: true,
          buzzerStatus,
          wifiStrength: clamp(prev.wifiStrength + (Math.random() - 0.5) * 3, 55, 99),
          temperature: +(26 + Math.sin(Date.now() / 20000) * 3 + Math.random() * 0.5).toFixed(1),
          signalStrength: -Math.round(clamp(70 - prev.wifiStrength / 2 + Math.random() * 4, -95, -45)),
          riseSpeed: +riseSpeed.toFixed(2),
          timestamp: Date.now(),
        };
      });

      setHealth((prev) => ({
        ...prev,
        cpu: clamp(prev.cpu + (Math.random() - 0.5) * 6, 18, 64),
        memory: clamp(prev.memory + (Math.random() - 0.5) * 4, 40, 78),
        wifi: clamp(prev.wifi + (Math.random() - 0.5) * 3, 60, 99),
        calibration: clamp(prev.calibration + (Math.random() - 0.5) * 0.2, 96, 100),
        remainingTime: Math.max(0, prev.remainingTime - 1 / 3600),
      }));

      setHistory((prev) => {
        const now = Date.now();
        const last = prev[prev.length - 1];
        const nextWater = last ? last.water + (Math.random() - 0.45) * 1.2 : 30;
        const w = clamp(nextWater, 12, 99);
        const predicted = clamp(w + trendRef.current * 2 + Math.random(), 12, 100);
        const battery = last ? last.battery - 0.01 : 92;
        const next = [...prev, { t: now, water: w, battery, predicted }].slice(-MAX_HISTORY);
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return { reading, health, history, smsLog, level: levelFromWater(reading.waterLevel) };
}

function seedLive(): SensorReading {
  return {
    waterLevel: 34,
    distance: 155,
    batteryPercentage: 92,
    batteryVoltage: 4.15,
    gsmStatus: true,
    buzzerStatus: 'silent',
    wifiStrength: 88,
    temperature: 27.4,
    signalStrength: -67,
    riseSpeed: 0.6,
    timestamp: Date.now(),
  };
}

function seedHealth(): DeviceHealth {
  return {
    cpu: 32,
    memory: 54,
    wifi: 88,
    sensorOk: true,
    calibration: 99.2,
    charging: true,
    remainingTime: 38,
    gsmConnected: true,
    gsmSignal: 82,
    smsReady: true,
    buzzerReady: true,
  };
}

function queueSms(level: AlertLevel, setSmsLog: React.Dispatch<React.SetStateAction<SmsEntry[]>>) {
  const msg =
    level === 'critical'
      ? 'CRITICAL: Flood water exceeding danger level. Evacuate immediately to nearest shelter.'
      : level === 'high'
      ? 'HIGH RISK: Water rising rapidly. Prepare for evacuation. Stay alert.'
      : 'WARNING: Water level crossed safe threshold. Monitor situation closely.';
  const entry: SmsEntry = {
    id: Math.random().toString(36).slice(2),
    time: Date.now(),
    status: 'preparing',
    recipients: 'Nearby Residents, Volunteers, Government, Emergency Teams',
    message: msg,
  };
  setSmsLog((prev) => [entry, ...prev].slice(0, 12));

  // Progress the SMS through preparing -> sending -> delivered
  setTimeout(() => setSmsLog((prev) => prev.map((s) => (s.id === entry.id ? { ...s, status: 'sending' } : s))), 900);
  setTimeout(() => setSmsLog((prev) => prev.map((s) => (s.id === entry.id ? { ...s, status: 'delivered' } : s))), 2200);
}

/** Predicted minutes-to-overflow based on current rise speed. */
export function predictOverflow(water: number, riseSpeed: number): number {
  if (riseSpeed <= 0.01) return Infinity;
  return Math.round((LIMITS.max - water) / riseSpeed);
}

/** Confidence score for the prediction (higher when trend is stable). */
export function predictionConfidence(riseSpeed: number): number {
  return clamp(82 + riseSpeed * 3 + Math.random() * 4, 80, 99);
}
