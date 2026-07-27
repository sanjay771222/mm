export interface MapPoint {
  id: string;
  name: string;
  type: 'device' | 'shelter' | 'hospital' | 'food' | 'police' | 'fire' | 'volunteer' | 'family';
  lat: number;
  lng: number;
  distance: number; // km from device
  capacity?: number;
  available?: number;
  phone: string;
  eta?: number; // minutes
}

// Centered roughly on a riverside town (Kerala-style coordinates for realism)
export const DEVICE_LOCATION: { lat: number; lng: number } = { lat: 10.0309, lng: 76.3315 };

export const MAP_POINTS: MapPoint[] = [
  { id: 'd1', name: 'ESP32 Sensor Node RVR-01', type: 'device', lat: 10.0309, lng: 76.3315, distance: 0, phone: '+91 90000 00001' },
  { id: 's1', name: 'Town Hall Shelter', type: 'shelter', lat: 10.0321, lng: 76.3342, distance: 0.8, capacity: 320, available: 188, phone: '+91 90000 00011', eta: 6 },
  { id: 's2', name: 'St. Mary School Camp', type: 'shelter', lat: 10.0282, lng: 76.3298, distance: 1.4, capacity: 260, available: 210, phone: '+91 90000 00012', eta: 9 },
  { id: 's3', name: 'Govt. Polytechnic Relief', type: 'shelter', lat: 10.0352, lng: 76.3281, distance: 2.1, capacity: 480, available: 360, phone: '+91 90000 00013', eta: 12 },
  { id: 'h1', name: 'District General Hospital', type: 'hospital', lat: 10.0341, lng: 76.3361, distance: 1.1, capacity: 400, available: 120, phone: '+91 90000 00021', eta: 8 },
  { id: 'h2', name: 'Sunrise Emergency Clinic', type: 'hospital', lat: 10.0275, lng: 76.3338, distance: 1.8, capacity: 80, available: 24, phone: '+91 90000 00022', eta: 11 },
  { id: 'h3', name: 'Red Cross Blood Bank', type: 'hospital', lat: 10.0318, lng: 76.3275, distance: 1.0, capacity: 60, available: 40, phone: '+91 90000 00023', eta: 7 },
  { id: 'f1', name: 'Community Kitchen - Ward 4', type: 'food', lat: 10.0299, lng: 76.3331, distance: 0.6, capacity: 500, available: 420, phone: '+91 90000 00031', eta: 5 },
  { id: 'f2', name: 'NGO Relief Center - Hope', type: 'food', lat: 10.0338, lng: 76.3302, distance: 1.3, capacity: 350, available: 280, phone: '+91 90000 00032', eta: 10 },
  { id: 'f3', name: 'Water Distribution - Tank 2', type: 'food', lat: 10.0268, lng: 76.3309, distance: 1.9, capacity: 800, available: 650, phone: '+91 90000 00033', eta: 13 },
  { id: 'p1', name: 'Central Police Station', type: 'police', lat: 10.0312, lng: 76.3351, distance: 0.9, capacity: 40, available: 18, phone: '100', eta: 6 },
  { id: 'fr1', name: 'Fire & Rescue Brigade', type: 'fire', lat: 10.0329, lng: 76.3289, distance: 0.7, capacity: 30, available: 22, phone: '101', eta: 5 },
  { id: 'v1', name: 'Arun Kumar (Volunteer)', type: 'volunteer', lat: 10.0305, lng: 76.3328, distance: 0.3, phone: '+91 90000 00041', eta: 3 },
  { id: 'v2', name: 'Priya Menon (Volunteer)', type: 'volunteer', lat: 10.0291, lng: 76.3301, distance: 0.5, phone: '+91 90000 00042', eta: 4 },
  { id: 'v3', name: 'Sahil Rao (Volunteer)', type: 'volunteer', lat: 10.0335, lng: 76.3319, distance: 0.8, phone: '+91 90000 00043', eta: 6 },
  { id: 'fa1', name: 'Affected Families - Riverside', type: 'family', lat: 10.0302, lng: 76.3298, distance: 0.4, capacity: 45, available: 45, phone: '-', eta: 0 },
];

export interface Volunteer {
  id: string;
  name: string;
  status: 'available' | 'travelling' | 'helping' | 'completed';
  task: string;
  distance: number;
  phone: string;
  lat: number;
  lng: number;
}

export const VOLUNTEERS: Volunteer[] = [
  { id: 'v1', name: 'Arun Kumar', status: 'available', task: 'On standby', distance: 0.3, phone: '+91 90000 00041', lat: 10.0305, lng: 76.3328 },
  { id: 'v2', name: 'Priya Menon', status: 'travelling', task: 'En route to Shelter S2', distance: 1.1, phone: '+91 90000 00042', lat: 10.0291, lng: 76.3301 },
  { id: 'v3', name: 'Sahil Rao', status: 'helping', task: 'Rescue - Ward 4', distance: 0.8, phone: '+91 90000 00043', lat: 10.0335, lng: 76.3319 },
  { id: 'v4', name: 'Nisha Patel', status: 'completed', task: 'Food distribution done', distance: 1.6, phone: '+91 90000 00044', lat: 10.0283, lng: 76.3334 },
  { id: 'v5', name: 'Rahul Das', status: 'available', task: 'On standby', distance: 0.9, phone: '+91 90000 00045', lat: 10.0319, lng: 76.3297 },
];

export interface FloodEvent {
  year: number;
  severity: 'minor' | 'moderate' | 'major' | 'extreme';
  affected: number;
}

export const FLOOD_HISTORY: FloodEvent[] = [
  { year: 2018, severity: 'extreme', affected: 540000 },
  { year: 2019, severity: 'moderate', affected: 120000 },
  { year: 2020, severity: 'minor', affected: 42000 },
  { year: 2021, severity: 'major', affected: 210000 },
  { year: 2022, severity: 'moderate', affected: 95000 },
  { year: 2023, severity: 'minor', affected: 38000 },
  { year: 2024, severity: 'major', affected: 175000 },
  { year: 2025, severity: 'moderate', affected: 88000 },
];
