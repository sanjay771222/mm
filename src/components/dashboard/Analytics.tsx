import { useMemo } from 'react';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { TrendingUp, Activity, Battery, Bell, History, Gauge } from 'lucide-react';
import { GlassCard, SectionHeading, AnimatedCounter } from '@/components/ui';
import { type SensorReading, type DeviceHealth, LIMITS } from '@/lib/sensor';
import { FLOOD_HISTORY } from '@/lib/mockData';

const tooltipStyle = {
  background: 'rgba(10,15,31,0.92)',
  border: '1px solid rgba(56,189,248,0.3)',
  borderRadius: 12,
  color: '#e2e8f0',
  fontSize: 12,
};

export function Analytics({
  history, reading, health,
}: {
  history: { t: number; water: number; battery: number; predicted: number }[];
  reading: SensorReading;
  health: DeviceHealth;
}) {
  const series = useMemo(
    () => history.map((h) => ({ time: new Date(h.t).toLocaleTimeString([], { minute: '2-digit', second: '2-digit' }), ...h })),
    [history]
  );

  const accuracyData = [
    { name: 'Mon', value: 96 }, { name: 'Tue', value: 98 }, { name: 'Wed', value: 97 }, { name: 'Thu', value: 99 }, { name: 'Fri', value: 98 }, { name: 'Sat', value: 99 }, { name: 'Sun', value: 99 },
  ];
  const sensorHealth = [
    { metric: 'WiFi', value: health.wifi }, { metric: 'Battery', value: reading.batteryPercentage }, { metric: 'CPU', value: 100 - health.cpu }, { metric: 'Memory', value: 100 - health.memory }, { metric: 'GSM', value: 82 }, { metric: 'Sensor', value: 96 },
  ];
  const alertData = [
    { name: 'Safe', value: 142, color: '#22c55e' },
    { name: 'Warning', value: 38, color: '#eab308' },
    { name: 'High', value: 14, color: '#f97316' },
    { name: 'Critical', value: 5, color: '#ef4444' },
  ];
  const historyData = FLOOD_HISTORY.map((f) => ({ year: f.year, affected: f.affected / 1000, severity: f.severity }));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MiniStat icon={<TrendingUp className="w-4 h-4" />} label="Prediction Accuracy" value={99.8} suffix="%" decimals={1} />
        <MiniStat icon={<Activity className="w-4 h-4" />} label="Sensor Uptime" value={99.4} suffix="%" decimals={1} />
        <MiniStat icon={<Bell className="w-4 h-4" />} label="Alerts (30d)" value={199} suffix="" />
        <MiniStat icon={<Gauge className="w-4 h-4" />} label="Avg Water Level" value={48.2} suffix=" cm" decimals={1} />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <ChartCard title="Water Trend & AI Prediction" subtitle="Live vs predicted (cm)" icon={<TrendingUp className="w-5 h-5" />}>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={series}>
              <defs>
                <linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gPred" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#818cf8" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 10 }} interval="preserveStartEnd" />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="water" stroke="#22d3ee" strokeWidth={2} fill="url(#gWater)" name="Live" />
              <Area type="monotone" dataKey="predicted" stroke="#818cf8" strokeWidth={2} strokeDasharray="5 4" fill="url(#gPred)" name="Predicted" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Prediction Accuracy" subtitle="Last 7 days (%)" icon={<Activity className="w-5 h-5" />}>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis domain={[90, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2.5} dot={{ fill: '#22c55e', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Sensor Health" subtitle="Subsystem radar" icon={<Gauge className="w-5 h-5" />}>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={sensorHealth}>
              <PolarGrid stroke="rgba(148,163,184,0.15)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 9 }} />
              <Radar dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.35} strokeWidth={2} />
              <Tooltip contentStyle={tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Alert Distribution" subtitle="Last 30 days by level" icon={<Bell className="w-5 h-5" />}>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={alertData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {alertData.map((d) => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Flood History" subtitle="Affected citizens by year (thousands)" icon={<History className="w-5 h-5" />}>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={historyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
            <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 11 }} />
            <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="affected" radius={[6, 6, 0, 0]}>
              {historyData.map((d) => (
                <Cell key={d.year} fill={d.severity === 'extreme' ? '#ef4444' : d.severity === 'major' ? '#f97316' : d.severity === 'moderate' ? '#eab308' : '#22c55e'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

function ChartCard({ title, subtitle, icon, children }: { title: string; subtitle: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <GlassCard className="p-5">
      <SectionHeading title={title} subtitle={subtitle} icon={icon} />
      {children}
    </GlassCard>
  );
}

function MiniStat({ icon, label, value, suffix, decimals = 0 }: { icon: React.ReactNode; label: string; value: number; suffix: string; decimals?: number }) {
  return (
    <GlassCard className="p-4">
      <div className="flex items-center gap-2 text-xs text-slate-400">{icon}{label}</div>
      <p className="mt-2 text-2xl font-semibold font-mono-tech text-white">
        <AnimatedCounter value={value} suffix={suffix} decimals={decimals} />
      </p>
    </GlassCard>
  );
}
