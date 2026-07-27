import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LifeBuoy, Send, Check, Phone, MapPin, Users, Siren } from 'lucide-react';
import { GlassCard, Badge, SectionHeading } from '@/components/ui';

const TYPES = ['Rescue', 'Food', 'Water', 'Shelter', 'Medicine', 'Emergency'] as const;
type ReqType = (typeof TYPES)[number];

export function HelpRequest() {
  const [form, setForm] = useState({ name: '', phone: '', location: '', type: 'Rescue' as ReqType, people: 1 });
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', phone: '', location: '', type: 'Rescue', people: 1 });
    }, 3500);
  };

  return (
    <GlassCard className="p-6">
      <SectionHeading title="Request Help" subtitle="Citizen emergency request form" icon={<LifeBuoy className="w-5 h-5" />} />
      <form onSubmit={submit} className="grid md:grid-cols-2 gap-4">
        <Field label="Name" icon={<Users className="w-4 h-4" />}>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="input" />
        </Field>
        <Field label="Phone" icon={<Phone className="w-4 h-4" />}>
          <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91..." className="input" />
        </Field>
        <Field label="Location" icon={<MapPin className="w-4 h-4" />}>
          <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Address / landmark" className="input" />
        </Field>
        <Field label="People Count" icon={<Users className="w-4 h-4" />}>
          <input type="number" min={1} max={50} value={form.people} onChange={(e) => setForm({ ...form, people: +e.target.value })} className="input" />
        </Field>
        <div className="md:col-span-2">
          <p className="text-xs text-slate-400 mb-2">Emergency type</p>
          <div className="flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setForm({ ...form, type: t })}
                className={`px-3.5 py-2 rounded-lg text-sm border transition-all ${
                  form.type === t ? 'glass-light border-flood-cyan/40 text-white shadow-glow-cyan' : 'glass text-slate-300 border-white/10'
                }`}
              >
                {t === 'Emergency' && <Siren className="w-3.5 h-3.5 inline mr-1.5 text-flood-crit" />}
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <button type="submit" className="w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-flood-cyan to-flood-deep text-white font-medium hover:shadow-glow-cyan transition-all flex items-center justify-center gap-2">
            <Send className="w-4 h-4" /> Submit Request
          </button>
        </div>
      </form>
      <AnimatePresence>
        {submitted && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 p-3 rounded-xl bg-flood-safe/15 border border-flood-safe/40 text-flood-safe text-sm flex items-center gap-2">
            <Check className="w-4 h-4" /> Request received. Nearest volunteers have been notified.
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

function Field({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs text-slate-400 mb-1.5 flex items-center gap-1.5">{icon}{label}</span>
      {children}
    </label>
  );
}
