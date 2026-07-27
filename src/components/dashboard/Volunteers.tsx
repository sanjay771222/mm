import { motion } from 'framer-motion';
import { Users, MapPin, Phone, Navigation } from 'lucide-react';
import { GlassCard, Badge, SectionHeading } from '@/components/ui';
import { VOLUNTEERS, type Volunteer } from '@/lib/mockData';

const STATUS_META: Record<Volunteer['status'], { color: 'green' | 'cyan' | 'orange' | 'slate'; label: string }> = {
  available: { color: 'green', label: 'Available' },
  travelling: { color: 'cyan', label: 'Travelling' },
  helping: { color: 'orange', label: 'Helping' },
  completed: { color: 'slate', label: 'Completed' },
};

export function VolunteersModule() {
  const counts = {
    available: VOLUNTEERS.filter((v) => v.status === 'available').length,
    travelling: VOLUNTEERS.filter((v) => v.status === 'travelling').length,
    helping: VOLUNTEERS.filter((v) => v.status === 'helping').length,
    completed: VOLUNTEERS.filter((v) => v.status === 'completed').length,
  };
  return (
    <GlassCard className="p-6">
      <SectionHeading title="Volunteers" subtitle="Live volunteer dispatch & location" icon={<Users className="w-5 h-5" />} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {(['available', 'travelling', 'helping', 'completed'] as const).map((s) => (
          <div key={s} className="p-3 rounded-xl glass-light text-center">
            <p className="text-2xl font-semibold font-mono-tech text-white">{counts[s]}</p>
            <p className="text-xs text-slate-400 mt-0.5">{STATUS_META[s].label}</p>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {VOLUNTEERS.map((v, i) => (
          <motion.div key={v.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="p-4 rounded-xl glass-light">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-white">{v.name}</p>
              <Badge color={STATUS_META[v.status].color}>{STATUS_META[v.status].label}</Badge>
            </div>
            <p className="mt-2 text-xs text-slate-400">{v.task}</p>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {v.distance} km</span>
              <span className="flex items-center gap-1"><Navigation className="w-3 h-3" /> live</span>
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> call</span>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
