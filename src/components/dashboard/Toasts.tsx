import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Droplets, Bell, AlertTriangle } from 'lucide-react';

export interface Toast {
  id: string;
  title: string;
  desc: string;
  type: 'info' | 'warn' | 'error' | 'success';
}

const ICONS = {
  info: Droplets, warn: AlertTriangle, error: AlertTriangle, success: Bell,
};
const COLORS = {
  info: '#22d3ee', warn: '#eab308', error: '#ef4444', success: '#22c55e',
};

export function ToastHost({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: string) => void }) {
  return (
    <div className="fixed top-20 right-4 z-[1000] flex flex-col gap-2 w-80 max-w-[90vw]">
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = ICONS[t.type];
          const color = COLORS[t.type];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="glass-strong rounded-xl p-3.5 border flex gap-3"
              style={{ borderColor: `${color}55` }}
              onClick={() => onDismiss(t.id)}
            >
              <div className="grid place-items-center w-9 h-9 rounded-lg shrink-0" style={{ background: `${color}22`, color }}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-white">{t.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{t.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/** Hook that generates contextual toasts based on sensor state. */
export function useToastEngine(level: ReturnType<typeof import('@/lib/sensor')['levelFromWater']>, battery: number, wifi: number) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const lastLevel = useRef<string>('safe');
  const lastBattery = useRef(50);

  useEffect(() => {
    const id = Math.random().toString(36).slice(2);
    if (level !== lastLevel.current && (level === 'warning' || level === 'high' || level === 'critical')) {
      void id;
      setToasts((t) => [...t, {
        id, type: (level === 'critical' ? 'error' : 'warn') as Toast['type'],
        title: level === 'critical' ? 'Critical Flood Warning' : level === 'high' ? 'High Risk Alert' : 'Water Rising',
        desc: `Water crossed ${level === 'critical' ? 'critical' : 'warning'} threshold. SMS dispatched.`,
      }].slice(-4));
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
    }
    lastLevel.current = level;
  }, [level]);

  useEffect(() => {
    if (battery < 20 && lastBattery.current >= 20) {
      const id = Math.random().toString(36).slice(2);
      setToasts((t) => [...t, { id, type: 'error' as const, title: 'Battery Low', desc: `ESP32 battery at ${battery.toFixed(0)}%.` }].slice(-4));
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
    }
    lastBattery.current = battery;
  }, [battery]);

  const dismiss = (id: string) => setToasts((t) => t.filter((x) => x.id !== id));
  return { toasts, dismiss };
}
