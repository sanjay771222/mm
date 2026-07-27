import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity, Cpu, Radio, BatteryCharging, Brain, Wifi, Droplets, MapPin, ShieldAlert,
  UtensilsCrossed, Bell, Satellite, Gauge, ArrowRight, Menu, X,
} from 'lucide-react';
import { GlassCard, Badge, AnimatedCounter, FadeIn } from '@/components/ui';

const SCENES = [
  {
    key: 'river',
    label: 'River Monitoring',
    video: 'https://videos.pexels.com/video-files/4763824/4763824-uhd_3840_2160_30fps.mp4',
    poster: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    key: 'urban',
    label: 'Urban Flood',
    video: 'https://videos.pexels.com/video-files/5771085/5771085-hd_1920_1080_30fps.mp4',
    poster: 'https://images.pexels.com/photos/14470/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    key: 'reservoir',
    label: 'Reservoir',
    video: 'https://videos.pexels.com/video-files/2795730/2795730-uhd_3840_2160_25fps.mp4',
    poster: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    key: 'emergency',
    label: 'Emergency Response',
    video: 'https://videos.pexels.com/video-files/2887463/2887463-hd_1920_1080_30fps.mp4',
    poster: 'https://images.pexels.com/photos/2698929/pexels-photo-2698929.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
];

const NAV = ['Dashboard', 'Features', 'Prediction', 'Emergency', 'Community', 'Contact'];

const HARDWARE = [
  { icon: Cpu, label: 'ESP32' },
  { icon: Activity, label: 'Ultrasonic Sensor' },
  { icon: Radio, label: 'GSM' },
  { icon: BatteryCharging, label: 'Battery' },
  { icon: Brain, label: 'AI Prediction' },
  { icon: Wifi, label: 'Live Status' },
];

const STATS = [
  { value: 10000, suffix: '+', label: 'Citizens Protected' },
  { value: 250, suffix: '+', label: 'Sensors Connected' },
  { value: 99.8, suffix: '%', label: 'Prediction Accuracy', decimals: 1 },
  { value: 24, suffix: '/7', label: 'Monitoring' },
];

const FEATURES = [
  { icon: Droplets, title: 'Live Water Monitoring', desc: 'Real-time water level tracking with animated tank visualization and threshold alerts.', color: '#22d3ee' },
  { icon: Brain, title: 'AI Flood Prediction', desc: 'Machine-learning models estimate flood time, overflow volume, and risk confidence.', color: '#38bdf8' },
  { icon: Radio, title: 'GSM SMS Alerts', desc: 'Automatic community alerts to residents, volunteers, and emergency teams.', color: '#818cf8' },
  { icon: MapPin, title: 'Live Emergency Map', desc: 'Shelters, hospitals, food centers, and volunteer locations on an interactive map.', color: '#22c55e' },
  { icon: ShieldAlert, title: 'Emergency Response', desc: 'Color-coded alert levels from safe to critical with buzzer and screen flash.', color: '#f97316' },
  { icon: Satellite, title: 'ESP32 / MQTT Ready', desc: 'Production-ready for REST, MQTT, and WebSocket integration with IoT hardware.', color: '#eab308' },
];

export default function Landing({ onEnterDashboard }: { onEnterDashboard: () => void }) {
  const [scene, setScene] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-navy-950 text-white overflow-hidden">
      {/* ---------- Cinematic video background ---------- */}
      <div className="fixed inset-0 z-0">
        {SCENES.map((s, i) => (
          <video
            key={s.key}
            src={s.video}
            poster={s.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[1800ms]"
            style={{ opacity: i === scene ? 1 : 0 }}
          />
        ))}
        {/* Gradient + overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/55 to-navy-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-transparent to-navy-950/60" />
        {/* Subtle animated overlay image (radial glow) */}
        <motion.div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(34,211,238,0.18), transparent 55%), radial-gradient(circle at 80% 80%, rgba(99,102,241,0.14), transparent 50%)',
          }}
          animate={{ opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* ---------- Navbar ---------- */}
      <nav className="fixed top-0 inset-x-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-flood-cyan to-flood-deep shadow-glow-cyan">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <span className="font-serif-premium italic text-xl text-white tracking-tight">FloodShield<span className="text-flood-cyan"> AI</span></span>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="px-4 py-2 text-sm text-slate-200/90 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                {n}
              </a>
            ))}
            <button
              onClick={onEnterDashboard}
              className="ml-3 px-5 py-2.5 rounded-xl glass-light text-sm font-medium text-white hover:bg-flood-cyan/20 transition-all hover:shadow-glow-cyan flex items-center gap-2"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button className="lg:hidden p-2 text-white" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden glass-strong border-t border-white/10"
            >
              <div className="px-6 py-4 flex flex-col gap-1">
                {NAV.map((n) => (
                  <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="py-2.5 text-slate-200 hover:text-white">
                    {n}
                  </a>
                ))}
                <button onClick={onEnterDashboard} className="mt-2 px-5 py-3 rounded-xl bg-flood-cyan/20 text-white font-medium">
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ---------- Hero ---------- */}
      <section className="relative z-10 min-h-screen flex flex-col justify-center px-6 lg:px-8 pt-24 pb-12">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <Badge color="cyan">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-flood-cyan opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-flood-cyan" />
              </span>
              AI Powered Flood Monitoring Platform
            </Badge>

            <h1 className="mt-6 font-serif-premium text-5xl md:text-7xl leading-[1.05] text-white text-balance">
              Predict Floods Before They Become <span className="gradient-text italic">Disasters</span>
            </h1>

            <p className="mt-6 text-lg text-slate-300/90 max-w-2xl leading-relaxed">
              Monitor water levels using IoT sensors, predict flood risks with AI, automatically alert nearby communities through GSM SMS, locate shelters, hospitals, and emergency services — all from one intelligent platform.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={onEnterDashboard}
                className="group px-7 py-3.5 rounded-xl glass-light text-white font-medium hover:bg-flood-cyan/20 transition-all hover:shadow-glow-cyan flex items-center gap-2"
              >
                View Live Dashboard
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-7 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white font-medium hover:bg-white/15 transition-all flex items-center gap-2">
                <Cpu className="w-4 h-4" /> Connect Device
              </button>
            </div>

            {/* Hardware summary */}
            <div className="mt-10 flex flex-wrap gap-2.5">
              {HARDWARE.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg glass-light text-sm text-slate-200"
                >
                  <h.icon className="w-4 h-4 text-flood-cyan" /> {h.label}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Scene switcher + floating bob device card */}
          <div className="mt-14 grid lg:grid-cols-[1fr_auto] gap-6 items-end">
            <div className="flex flex-wrap gap-2.5">
              {SCENES.map((s, i) => (
                <button
                  key={s.key}
                  onClick={() => setScene(i)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                    i === scene
                      ? 'glass-light border-flood-cyan/40 text-white shadow-glow-cyan'
                      : 'glass text-slate-300 border-white/10 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <motion.div
              className="animate-bob"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <GlassCard strong className="p-5 w-72">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-flood-cyan" />
                    <span className="text-xs uppercase tracking-widest text-slate-400">Live Node</span>
                  </div>
                  <Badge color="green"><span className="h-1.5 w-1.5 rounded-full bg-flood-safe animate-pulse" /> Online</Badge>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-semibold font-mono-tech text-white">34.2<span className="text-base text-slate-400"> cm</span></p>
                    <p className="text-xs text-slate-400 mt-1">Water level · RVR-01</p>
                  </div>
                  <Droplets className="w-10 h-10 text-flood-cyan/70" />
                </div>
                <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full w-[34%] rounded-full bg-gradient-to-r from-flood-safe to-flood-cyan" />
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="max-w-7xl mx-auto w-full mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.1}>
              <GlassCard className="p-5 text-center">
                <p className="text-3xl md:text-4xl font-semibold gradient-text font-mono-tech">
                  <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-2 text-sm text-slate-300">{s.label}</p>
              </GlassCard>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section id="features" className="relative z-10 bg-navy-950/80 backdrop-blur-xl py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-14">
            <Badge color="cyan">Platform Capabilities</Badge>
            <h2 className="mt-4 text-4xl md:text-5xl font-serif-premium text-white">One platform. Total flood readiness.</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              From IoT sensor ingestion to AI prediction and community-wide SMS alerts — FloodShield AI unifies every layer of disaster response.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.08}>
                <GlassCard className="p-6 h-full group">
                  <div className="grid place-items-center w-12 h-12 rounded-xl mb-4" style={{ background: `${f.color}22`, color: f.color }}>
                    <f.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-sm text-flood-cyan opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </GlassCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Emergency / Community / Contact CTA ---------- */}
      <section id="emergency" className="relative z-10 bg-navy-950 py-24 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <FadeIn>
            <Badge color="red"><ShieldAlert className="w-3 h-3" /> Emergency Ready</Badge>
            <h2 className="mt-4 text-4xl md:text-5xl font-serif-premium text-white">When seconds matter, every alert counts.</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Automatic GSM SMS dispatch, color-coded alert levels, continuous buzzer, and instant shelter routing — built for government agencies, municipalities, and smart-city deployments.
            </p>
            <button
              onClick={onEnterDashboard}
              className="mt-8 px-8 py-4 rounded-xl bg-gradient-to-r from-flood-cyan to-flood-deep text-white font-medium hover:shadow-glow-cyan transition-all inline-flex items-center gap-2"
            >
              Launch Command Center <ArrowRight className="w-4 h-4" />
            </button>
          </FadeIn>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer id="contact" className="relative z-10 glass-nav border-t border-white/10 py-10 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-flood-cyan to-flood-deep">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif-premium italic text-lg text-white">FloodShield<span className="text-flood-cyan"> AI</span></span>
            </div>
            <p className="mt-3 text-sm text-slate-400">Smart flood monitoring & early warning platform for resilient communities.</p>
          </div>
          {[
            { t: 'Platform', items: ['Dashboard', 'Prediction', 'Emergency', 'Analytics'] },
            { t: 'Resources', items: ['Shelters', 'Hospitals', 'Food Relief', 'Volunteers'] },
            { t: 'Contact', items: ['command@floodshield.ai', '+91 90000 00000', 'Disaster Control Room', '24/7 Hotline'] },
          ].map((col) => (
            <div key={col.t}>
              <p className="text-sm font-semibold text-white">{col.t}</p>
              <ul className="mt-3 space-y-2">
                {col.items.map((it) => (
                  <li key={it} className="text-sm text-slate-400 hover:text-flood-cyan cursor-pointer transition-colors">{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 FloodShield AI. Built for resilient smart cities.</p>
          <p>ESP32 · MQTT · WebSocket · REST API ready</p>
        </div>
      </footer>
    </div>
  );
}
