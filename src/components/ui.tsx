import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';

/* ---------- GlassCard ---------- */
export function GlassCard({
  children,
  className = '',
  strong = false,
  glow = false,
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  glow?: boolean;
  hover?: boolean;
}) {
  return (
    <div
      className={`${strong ? 'glass-strong' : 'glass'} rounded-2xl ${
        hover ? 'transition-all duration-300 hover:border-flood-cyan/30 hover:shadow-glow-cyan' : ''
      } ${glow ? 'shadow-glow-cyan' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- AnimatedCounter ---------- */
export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  className = '',
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1600, bounce: 0 });

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  useEffect(() => {
    return spring.on('change', (v) => {
      if (ref.current) ref.current.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
    });
  }, [spring, prefix, suffix, decimals]);

  return <span ref={ref} className={className}>{`${prefix}${(0).toFixed(decimals)}${suffix}`}</span>;
}

/* ---------- Badge ---------- */
export function Badge({ children, color = 'cyan' }: { children: React.ReactNode; color?: 'cyan' | 'green' | 'yellow' | 'orange' | 'red' | 'slate' }) {
  const map: Record<string, string> = {
    cyan: 'bg-flood-cyan/15 text-flood-cyan border-flood-cyan/30',
    green: 'bg-flood-safe/15 text-flood-safe border-flood-safe/30',
    yellow: 'bg-flood-warn/15 text-flood-warn border-flood-warn/30',
    orange: 'bg-flood-high/15 text-flood-high border-flood-high/30',
    red: 'bg-flood-crit/15 text-flood-crit border-flood-crit/30',
    slate: 'bg-slate-400/10 text-slate-300 border-slate-400/25',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${map[color]}`}>
      {children}
    </span>
  );
}

/* ---------- ProgressBar ---------- */
export function ProgressBar({ value, color = '#22d3ee', height = 8 }: { value: number; color?: string; height?: number }) {
  return (
    <div className="w-full rounded-full overflow-hidden bg-white/5" style={{ height }}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: color, boxShadow: `0 0 12px ${color}` }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </div>
  );
}

/* ---------- StatTile ---------- */
export function StatTile({ label, value, sub, color = '#22d3ee', icon }: { label: string; value: string; sub?: string; color?: string; icon?: React.ReactNode }) {
  return (
    <GlassCard className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-white font-mono-tech">{value}</p>
          {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
        </div>
        {icon && (
          <div className="rounded-xl p-2.5" style={{ background: `${color}22`, color }}>
            {icon}
          </div>
        )}
      </div>
    </GlassCard>
  );
}

/* ---------- SectionHeading ---------- */
export function SectionHeading({ title, subtitle, icon }: { title: string; subtitle?: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {icon && (
        <div className="grid place-items-center w-11 h-11 rounded-xl glass-light text-flood-cyan">{icon}</div>
      )}
      <div>
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
      </div>
    </div>
  );
}

/* ---------- FadeIn ---------- */
export function FadeIn({ children, delay = 0, y = 24, className = '' }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
