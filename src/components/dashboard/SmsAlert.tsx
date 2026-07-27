import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Check, Users, Bell, ShieldAlert } from 'lucide-react';
import { GlassCard, Badge, SectionHeading } from '@/components/ui';
import { type SmsEntry, type AlertLevel, LEVEL_META } from '@/lib/sensor';

/* ---------- SMS Alert System ---------- */
export function SmsAlert({ smsLog, level }: { smsLog: SmsEntry[]; level: AlertLevel }) {
  const recipients = ['Nearby Residents', 'Volunteers', 'Government', 'Emergency Teams'];
  return (
    <GlassCard className="p-6">
      <SectionHeading title="SMS Alert System" subtitle="GSM auto-dispatch to community" icon={<MessageSquare className="w-5 h-5" />} />
      <div className="grid md:grid-cols-[1fr_1.4fr] gap-5">
        <div>
          <p className="text-sm text-slate-400 mb-3">Recipient groups</p>
          <div className="grid grid-cols-2 gap-2">
            {recipients.map((r) => (
              <div key={r} className="flex items-center gap-2 p-2.5 rounded-lg glass-light text-sm text-slate-200">
                <Users className="w-3.5 h-3.5 text-flood-cyan" /> {r}
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-xl glass-light">
            <div className="flex items-center gap-2 text-sm text-white"><Bell className="w-4 h-4 text-flood-cyan" /> Trigger</div>
            <p className="mt-1 text-xs text-slate-400">
              Auto-fires when water crosses the <span className="text-flood-warn">Warning</span> threshold. Current level: <span style={{ color: LEVEL_META[level].hex }}>{LEVEL_META[level].label}</span>
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm text-slate-400 mb-3">Message history</p>
          <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar pr-1">
            <AnimatePresence initial={false}>
              {smsLog.length === 0 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-slate-500 py-8 text-center">
                  No alerts dispatched. System monitoring.
                </motion.p>
              )}
              {smsLog.map((s) => (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-3 rounded-xl glass-light"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">{new Date(s.time).toLocaleTimeString()}</span>
                    <SmsStatus status={s.status} />
                  </div>
                  <p className="mt-1.5 text-sm text-slate-200">{s.message}</p>
                  <p className="mt-1 text-xs text-slate-500">To: {s.recipients}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

function SmsStatus({ status }: { status: SmsEntry['status'] }) {
  if (status === 'delivered') return <Badge color="green"><Check className="w-3 h-3" /> Delivered</Badge>;
  if (status === 'sending') return <Badge color="cyan"><Send className="w-3 h-3" /> Sending</Badge>;
  return <Badge color="yellow"><span className="h-1.5 w-1.5 rounded-full bg-flood-warn animate-pulse" /> Preparing</Badge>;
}

/* ---------- Emergency Alert banner ---------- */
export function EmergencyBanner({ level }: { level: AlertLevel }) {
  const meta = LEVEL_META[level];
  const critical = level === 'critical';
  return (
    <motion.div
      animate={critical ? { boxShadow: [`0 0 30px ${meta.hex}55`, `0 0 60px ${meta.hex}99`, `0 0 30px ${meta.hex}55`] } : {}}
      transition={{ duration: 1.1, repeat: Infinity }}
      className="rounded-2xl p-5 glass-strong border flex items-center justify-between"
      style={{ borderColor: `${meta.hex}66` }}
    >
      <div className="flex items-center gap-3">
        <div className={`grid place-items-center w-12 h-12 rounded-xl ${critical ? 'buzzer-shake' : ''}`} style={{ background: `${meta.hex}22`, color: meta.hex }}>
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">Emergency Status</p>
          <p className="text-xl font-semibold" style={{ color: meta.hex }}>{meta.label}</p>
        </div>
      </div>
      <div className="hidden sm:flex items-center gap-2">
        {(['safe', 'warning', 'high', 'critical'] as AlertLevel[]).map((l) => (
          <div key={l} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: LEVEL_META[l].hex, opacity: l === level ? 1 : 0.3 }} />
            <span className="text-xs" style={{ color: l === level ? LEVEL_META[l].hex : '#64748b' }}>{LEVEL_META[l].label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
