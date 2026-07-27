import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, TrendingUp, Clock, Gauge, Brain } from 'lucide-react';
import { GlassCard, Badge, ProgressBar, SectionHeading } from '@/components/ui';
import {
  type SensorReading, type AlertLevel, LIMITS, LEVEL_META, predictOverflow, predictionConfidence,
} from '@/lib/sensor';

/* ---------- Live Water Monitor (animated tank) ---------- */
export function WaterMonitor({ reading, level }: { reading: SensorReading; level: AlertLevel }) {
  const pct = Math.min(100, (reading.waterLevel / LIMITS.max) * 100);
  const meta = LEVEL_META[level];
  const color = meta.hex;

  return (
    <GlassCard strong className="p-6">
      <SectionHeading
        title="Live Water Monitor"
        subtitle="ESP32 ultrasonic sensor · updates every second"
        icon={<Droplets className="w-5 h-5" />}
      />
      <div className="grid md:grid-cols-[260px_1fr] gap-6 items-center">
        {/* Animated tank */}
        <div className="relative mx-auto w-44 h-64 rounded-2xl glass-light overflow-hidden border border-white/10">
          {/* threshold lines */}
          {[LIMITS.safe, LIMITS.warning, LIMITS.high, LIMITS.critical].map((t) => (
            <div key={t} className="absolute inset-x-0 flex items-center" style={{ bottom: `${t}%` }}>
              <div className="w-full border-t border-dashed border-white/15" />
              <span className="absolute right-1 text-[10px] text-slate-400 bg-navy-950/70 px-1 rounded">{t}</span>
            </div>
          ))}
          {/* water */}
          <motion.div
            className="absolute inset-x-0 bottom-0 overflow-hidden"
            style={{ background: `linear-gradient(180deg, ${color}cc, ${color}66)` }}
            initial={{ height: 0 }}
            animate={{ height: `${pct}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="absolute top-0 inset-x-0 h-3 -translate-y-1.5">
              <div className="wave-anim absolute inset-x-0 h-3" style={{ background: `linear-gradient(90deg, ${color}00, ${color}aa, ${color}00)`, width: '200%' }} />
            </div>
            <div className="absolute top-2 inset-x-0 h-2 opacity-50">
              <div className="wave-anim-slow absolute inset-x-0 h-2" style={{ background: `linear-gradient(90deg, ${color}00, ${color}88, ${color}00)`, width: '200%' }} />
            </div>
          </motion.div>
          {/* percentage label */}
          <div className="absolute inset-0 grid place-items-center pointer-events-none">
            <div className="text-center">
              <p className="text-3xl font-semibold font-mono-tech text-white drop-shadow">{pct.toFixed(0)}%</p>
              <p className="text-xs text-white/80">{reading.waterLevel.toFixed(1)} cm</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Current Level</span>
            <span className="font-mono-tech text-lg text-white">{reading.waterLevel.toFixed(1)} cm</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Distance (sensor)</span>
            <span className="font-mono-tech text-lg text-white">{reading.distance.toFixed(1)} cm</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Rise Speed</span>
            <span className="font-mono-tech text-lg text-white">{reading.riseSpeed.toFixed(2)} cm/min</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Status</span>
            <Badge color={level === 'safe' ? 'green' : level === 'warning' ? 'yellow' : level === 'high' ? 'orange' : 'red'}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} /> {meta.label}
            </Badge>
          </div>
          <div className="pt-2 space-y-2">
            {[
              { label: 'Safe limit', v: LIMITS.safe, c: '#22c55e' },
              { label: 'Warning limit', v: LIMITS.warning, c: '#eab308' },
              { label: 'Critical limit', v: LIMITS.critical, c: '#ef4444' },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-3">
                <span className="text-xs text-slate-400 w-28">{l.label}</span>
                <div className="flex-1"><ProgressBar value={l.v} color={l.c} height={6} /></div>
                <span className="text-xs font-mono-tech text-slate-300 w-8 text-right">{l.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

/* ---------- AI Flood Prediction ---------- */
export function AiPrediction({ reading, level }: { reading: SensorReading; level: AlertLevel }) {
  const meta = LEVEL_META[level];
  const minsToOverflow = predictOverflow(reading.waterLevel, reading.riseSpeed);
  const confidence = predictionConfidence(reading.riseSpeed);
  const trend = reading.riseSpeed > 0.3 ? 'Rising' : reading.riseSpeed < 0.1 ? 'Stable' : 'Falling';
  const overflowLiters = Math.max(0, (reading.waterLevel - LIMITS.high) * 12).toFixed(0);

  return (
    <GlassCard strong className="p-6 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-flood-cyan/10 blur-3xl" />
      <SectionHeading title="AI Flood Prediction" subtitle="Neural forecast · live confidence" icon={<Brain className="w-5 h-5" />} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 relative">
        <PredictTile icon={<TrendingUp className="w-4 h-4" />} label="Current rise speed" value={`${reading.riseSpeed.toFixed(2)} cm/min`} />
        <PredictTile icon={<Gauge className="w-4 h-4" />} label="Water trend" value={trend} color={trend === 'Rising' ? '#f97316' : '#22c55e'} />
        <PredictTile icon={<Clock className="w-4 h-4" />} label="Expected flood time" value={minsToOverflow === Infinity ? 'Stable' : `${minsToOverflow} min`} />
        <PredictTile icon={<Droplets className="w-4 h-4" />} label="Estimated overflow" value={`${overflowLiters} L`} />
        <PredictTile icon={<Brain className="w-4 h-4" />} label="Risk level" value={meta.label} color={meta.hex} />
        <PredictTile icon={<TrendingUp className="w-4 h-4" />} label="Confidence" value={`${confidence.toFixed(1)}%`} color="#22d3ee" />
      </div>
      <div className="mt-5">
        <div className="flex justify-between text-xs text-slate-400 mb-1.5">
          <span>Confidence score</span><span>{confidence.toFixed(1)}%</span>
        </div>
        <ProgressBar value={confidence} color="#22d3ee" height={10} />
      </div>
      <AnimatePresence>
        {level === 'critical' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="mt-4 p-3 rounded-xl bg-flood-crit/15 border border-flood-crit/40 text-flood-crit text-sm flex items-center gap-2"
          >
            <Droplets className="w-4 h-4" /> Critical flood threshold exceeded. Immediate evacuation advised.
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

function PredictTile({ icon, label, value, color = '#e2e8f0' }: { icon: React.ReactNode; label: string; value: string; color?: string }) {
  return (
    <div className="p-4 rounded-xl glass-light">
      <div className="flex items-center gap-2 text-slate-400 text-xs">{icon}{label}</div>
      <p className="mt-2 text-lg font-semibold font-mono-tech" style={{ color }}>{value}</p>
    </div>
  );
}
