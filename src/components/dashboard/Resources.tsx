import { motion } from 'framer-motion';
import { Bed, UtensilsCrossed, Droplets, HeartPulse, Navigation, Phone, Home, Stethoscope, Ambulance, Pill } from 'lucide-react';
import { GlassCard, Badge, SectionHeading, ProgressBar } from '@/components/ui';
import { MAP_POINTS } from '@/lib/mockData';

/* ---------- Shelter Module ---------- */
export function ShelterModule() {
  const shelters = MAP_POINTS.filter((p) => p.type === 'shelter');
  return (
    <GlassCard className="p-6">
      <SectionHeading title="Nearest Shelters" subtitle="Available beds, food & medical" icon={<Home className="w-5 h-5" />} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {shelters.map((s, i) => {
          const occ = s.capacity ? ((s.capacity - (s.available ?? 0)) / s.capacity) * 100 : 0;
          return (
            <motion.div key={s.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="p-4 rounded-xl glass-light">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white">{s.name}</p>
                <Badge color="green">{s.available} beds</Badge>
              </div>
              <div className="mt-3 space-y-1.5">
                <Row icon={<Bed className="w-3.5 h-3.5" />} label="Beds" value={`${s.available}/${s.capacity}`} />
                <Row icon={<UtensilsCrossed className="w-3.5 h-3.5" />} label="Food" value="Available" />
                <Row icon={<Droplets className="w-3.5 h-3.5" />} label="Water" value="Stocked" />
                <Row icon={<HeartPulse className="w-3.5 h-3.5" />} label="Medical" value="On-site" />
              </div>
              <div className="mt-3"><ProgressBar value={occ} color="#22c55e" height={5} /></div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>{s.distance} km</span>
                <span className="flex items-center gap-1"><Navigation className="w-3 h-3" /> {s.eta}m</span>
                <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> Call</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}

/* ---------- Medical Module ---------- */
export function MedicalModule() {
  const med = MAP_POINTS.filter((p) => p.type === 'hospital');
  const extra = [
    { name: 'City Ambulance Fleet', type: 'Ambulance', avail: '8 active', icon: Ambulance, color: '#ef4444' },
    { name: 'District Blood Bank', type: 'Blood Bank', avail: '40 units', icon: Pill, color: '#f97316' },
    { name: '24/7 Emergency Clinic', type: 'Clinic', avail: 'Open', icon: Stethoscope, color: '#22c55e' },
  ];
  return (
    <GlassCard className="p-6">
      <SectionHeading title="Medical Resources" subtitle="Hospitals, ambulances & blood banks" icon={<HeartPulse className="w-5 h-5" />} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {med.map((h, i) => (
          <motion.div key={h.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="p-4 rounded-xl glass-light">
            <p className="text-sm font-medium text-white">{h.name}</p>
            <div className="mt-2 space-y-1.5">
              <Row icon={<HeartPulse className="w-3.5 h-3.5" />} label="Beds" value={`${h.available}/${h.capacity}`} />
              <Row icon={<Ambulance className="w-3.5 h-3.5" />} label="Ambulance" value="Available" />
              <Row icon={<Navigation className="w-3.5 h-3.5" />} label="Distance" value={`${h.distance} km · ${h.eta}m`} />
            </div>
          </motion.div>
        ))}
        {extra.map((e, i) => (
          <motion.div key={e.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (med.length + i) * 0.06 }} className="p-4 rounded-xl glass-light">
            <div className="flex items-center gap-2"><e.icon className="w-4 h-4" style={{ color: e.color }} /><p className="text-sm font-medium text-white">{e.name}</p></div>
            <div className="mt-2"><Badge color="cyan">{e.type}</Badge></div>
            <p className="mt-2 text-xs text-slate-400">{e.avail}</p>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}

/* ---------- Food Relief ---------- */
export function FoodModule() {
  const food = MAP_POINTS.filter((p) => p.type === 'food');
  return (
    <GlassCard className="p-6">
      <SectionHeading title="Food Relief" subtitle="Camps, kitchens & water distribution" icon={<UtensilsCrossed className="w-5 h-5" />} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {food.map((f, i) => (
          <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="p-4 rounded-xl glass-light">
            <p className="text-sm font-medium text-white">{f.name}</p>
            <div className="mt-2 space-y-1.5">
              <Row icon={<UtensilsCrossed className="w-3.5 h-3.5" />} label="Capacity" value={`${f.available}/${f.capacity}`} />
              <Row icon={<Droplets className="w-3.5 h-3.5" />} label="Water" value="Available" />
              <Row icon={<Navigation className="w-3.5 h-3.5" />} label="Distance" value={`${f.distance} km · ${f.eta}m`} />
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="flex items-center gap-1.5 text-slate-400">{icon}{label}</span>
      <span className="font-mono-tech text-slate-200">{value}</span>
    </div>
  );
}
