import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation, Phone } from 'lucide-react';
import { GlassCard, SectionHeading, Badge } from '@/components/ui';
import { DEVICE_LOCATION, MAP_POINTS, type MapPoint } from '@/lib/mockData';

const TYPE_COLOR: Record<MapPoint['type'], string> = {
  device: '#22d3ee',
  shelter: '#22c55e',
  hospital: '#f97316',
  food: '#eab308',
  police: '#38bdf8',
  fire: '#ef4444',
  volunteer: '#818cf8',
  family: '#fb7185',
};

const TYPE_LABEL: Record<MapPoint['type'], string> = {
  device: 'Device',
  shelter: 'Shelter',
  hospital: 'Hospital',
  food: 'Food',
  police: 'Police',
  fire: 'Fire',
  volunteer: 'Volunteer',
  family: 'Families',
};

function makeIcon(type: MapPoint['type']) {
  const color = TYPE_COLOR[type];
  const isDevice = type === 'device';
  const html = isDevice
    ? `<div style="position:relative;width:20px;height:20px;"><div style="position:absolute;inset:0;border-radius:50%;background:${color};box-shadow:0 0 0 6px ${color}33,0 0 18px ${color}"></div></div>`
    : `<div style="width:14px;height:14px;border-radius:50%;background:${color};border:2px solid rgba(255,255,255,0.85);box-shadow:0 0 10px ${color}88"></div>`;
  return L.divIcon({ html, className: '', iconSize: [20, 20], iconAnchor: [10, 10] });
}

export default function LiveMap() {
  const [selected, setSelected] = useState<MapPoint | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
  }, []);

  return (
    <GlassCard strong className="p-6">
      <SectionHeading title="Live Emergency Map" subtitle="Shelters, hospitals, food centers & volunteers" icon={<MapPin className="w-5 h-5" />} />
      <div className="grid lg:grid-cols-[1fr_320px] gap-5">
        <div className="h-[460px] rounded-2xl overflow-hidden border border-white/10">
          <MapContainer
            center={[DEVICE_LOCATION.lat, DEVICE_LOCATION.lng]}
            zoom={14}
            scrollWheelZoom
            style={{ height: '100%', width: '100%' }}
            ref={(m) => { if (m) mapRef.current = m; }}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; OpenStreetMap &copy; CARTO'
            />
            {/* Flood zone circle */}
            <Circle
              center={[DEVICE_LOCATION.lat, DEVICE_LOCATION.lng]}
              radius={700}
              pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.12, weight: 1.5, dashArray: '6 6' }}
            />
            {/* Safe zone */}
            <Circle
              center={[DEVICE_LOCATION.lat, DEVICE_LOCATION.lng]}
              radius={1400}
              pathOptions={{ color: '#22c55e', fillColor: '#22c55e', fillOpacity: 0.05, weight: 1, dashArray: '4 8' }}
            />
            {MAP_POINTS.map((p) => (
              <Marker key={p.id} position={[p.lat, p.lng]} icon={makeIcon(p.type)} eventHandlers={{ click: () => setSelected(p) }}>
                <Popup>
                  <div style={{ minWidth: 180 }}>
                    <strong style={{ color: TYPE_COLOR[p.type] }}>{TYPE_LABEL[p.type]}</strong>
                    <div style={{ fontSize: 13, marginTop: 4 }}>{p.name}</div>
                    {p.distance > 0 && <div style={{ fontSize: 12, color: '#94a3b8' }}>{p.distance} km away</div>}
                    {p.capacity != null && <div style={{ fontSize: 12, color: '#94a3b8' }}>Capacity {p.available}/{p.capacity}</div>}
                    <div style={{ fontSize: 12, color: '#94a3b8' }}>{p.phone}</div>
                  </div>
                </Popup>
              </Marker>
            ))}
            {selected && selected.type !== 'device' && (
              <Polyline
                positions={[[DEVICE_LOCATION.lat, DEVICE_LOCATION.lng], [selected.lat, selected.lng]]}
                pathOptions={{ color: TYPE_COLOR[selected.type], dashArray: '5 6', weight: 2 }}
              />
            )}
          </MapContainer>
        </div>

        {/* Side list */}
        <div className="space-y-2 max-h-[460px] overflow-y-auto no-scrollbar pr-1">
          {MAP_POINTS.filter((p) => p.type !== 'device').map((p) => (
            <button
              key={p.id}
              onClick={() => { setSelected(p); mapRef.current?.flyTo([p.lat, p.lng], 15); }}
              className={`w-full text-left p-3 rounded-xl glass-light transition-all ${selected?.id === p.id ? 'border-flood-cyan/40 shadow-glow-cyan' : 'hover:border-white/20'}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white">{p.name}</span>
                <Badge color="slate">{TYPE_LABEL[p.type]}</Badge>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-xs text-slate-400">
                <span>{p.distance} km</span>
                {p.capacity != null && <span>{p.available}/{p.capacity} cap</span>}
                <span className="flex items-center gap-1"><Navigation className="w-3 h-3" /> {p.eta}m</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-xs text-slate-500"><Phone className="w-3 h-3" /> {p.phone}</div>
            </button>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
