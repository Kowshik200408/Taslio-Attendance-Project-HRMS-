import React, { useState } from 'react';
import { 
  MapPin, 
  Building, 
  Clock, 
  ShieldCheck, 
  Save, 
  CheckCircle2, 
  Sliders,
  Compass
} from 'lucide-react';

interface GeofenceSettingsProps {
  initialSettings?: {
    officeName?: string;
    address?: string;
    latitude?: string;
    longitude?: string;
    radiusMeters?: number;
    graceMinutes?: number;
    shiftStart?: string;
    shiftEnd?: string;
  };
  onSaveSettings?: (settings: {
    officeName: string;
    address: string;
    latitude: string;
    longitude: string;
    radiusMeters: number;
    graceMinutes: number;
    shiftStart: string;
    shiftEnd: string;
  }) => void;
}

export const GeofenceSettings: React.FC<GeofenceSettingsProps> = ({ initialSettings, onSaveSettings }) => {
  const [officeName, setOfficeName] = useState(initialSettings?.officeName || 'Hyderabad HQ — Cyber Gateway');
  const [address, setAddress] = useState(initialSettings?.address || 'Building 14, Mindspace IT Park, Hitec City, Hyderabad 500081');
  const [latitude, setLatitude] = useState(initialSettings?.latitude || '17.4435');
  const [longitude, setLongitude] = useState(initialSettings?.longitude || '78.3772');
  const [radiusMeters, setRadiusMeters] = useState(initialSettings?.radiusMeters ?? 100);
  const [graceMinutes, setGraceMinutes] = useState(initialSettings?.graceMinutes ?? 15);
  const [shiftStart, setShiftStart] = useState(initialSettings?.shiftStart || '09:30');
  const [shiftEnd, setShiftEnd] = useState(initialSettings?.shiftEnd || '18:30');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSaveSettings) {
      onSaveSettings({
        officeName,
        address,
        latitude,
        longitude,
        radiusMeters,
        graceMinutes,
        shiftStart,
        shiftEnd
      });
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <MapPin className="w-6 h-6 text-indigo-600" />
          Geofence Boundaries & Terminal Configuration
        </h1>
      </div>

      {savedNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Geofence parameters updated! New mobile punches will evaluate within {radiusMeters}m radius.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Settings Form (7 Cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm">
          <form onSubmit={handleSave} className="space-y-5 text-xs">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 pb-2 border-b border-slate-100">
              <Building className="w-4 h-4 text-indigo-600" />
              Office Identity & Shift Timing
            </h2>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Office Name</label>
              <input
                type="text"
                value={officeName}
                onChange={(e) => setOfficeName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Physical Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none shadow-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Shift Start Time</label>
                <input
                  type="time"
                  value={shiftStart}
                  onChange={(e) => setShiftStart(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none shadow-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Shift End Time</label>
                <input
                  type="time"
                  value={shiftEnd}
                  onChange={(e) => setShiftEnd(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none shadow-sm"
                />
              </div>
            </div>

            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 pt-4 pb-2 border-b border-slate-100">
              <Compass className="w-4 h-4 text-cyan-600" />
              GPS Coordinates & Geofence Radius
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Latitude</label>
                <input
                  type="text"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 font-mono focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none shadow-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Longitude</label>
                <input
                  type="text"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 font-mono focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none shadow-sm"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-slate-700">
                  Geofence Radius Threshold: <strong className="text-indigo-600 font-mono">{radiusMeters} meters</strong>
                </label>
                <span className="text-[11px] text-slate-400">Standard Baseline: 100m</span>
              </div>
              <input
                type="range"
                min={30}
                max={500}
                step={10}
                value={radiusMeters}
                onChange={(e) => setRadiusMeters(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-slate-700">
                  Late Grace Period: <strong className="text-amber-600 font-mono">{graceMinutes} minutes</strong>
                </label>
                <span className="text-[11px] text-slate-400">Arrival after 09:45 marks Late</span>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                step={5}
                value={graceMinutes}
                onChange={(e) => setGraceMinutes(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-sm flex items-center gap-2 transition active:scale-95"
              >
                <Save className="w-4 h-4" />
                <span>Save Geofence Rules</span>
              </button>
            </div>
          </form>
        </div>

        {/* Visual Map / Radar Simulation Card (5 Cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Live Geofence Boundary Radar
            </h2>

            {/* Radar Animation Area */}
            <div className="relative w-full h-64 rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center">
              
              {/* Radar Grid Circles */}
              <div className="absolute w-52 h-52 rounded-full border border-indigo-200 animate-ping opacity-30" />
              <div className="absolute w-44 h-44 rounded-full border border-indigo-200" />
              <div className="absolute w-28 h-28 rounded-full border border-indigo-300 bg-indigo-50/40" />
              
              {/* Center Pin (Office) */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="p-2.5 rounded-full bg-indigo-600 text-white shadow-md shadow-indigo-600/30">
                  <Building className="w-5 h-5" />
                </div>
                <span className="mt-2 text-[11px] font-bold text-slate-800 bg-white px-2 py-0.5 rounded-md border border-slate-200 shadow-sm">
                  {radiusMeters}m Geofence
                </span>
              </div>

              {/* Sample simulated employee dots within geofence */}
              <div className="absolute top-16 left-28 w-3 h-3 rounded-full bg-emerald-500 shadow-sm" title="Madhu Saranya (38m)" />
              <div className="absolute bottom-20 right-24 w-3 h-3 rounded-full bg-emerald-500 shadow-sm" title="Bhargavi (14m)" />
              <div className="absolute top-24 right-20 w-3 h-3 rounded-full bg-amber-500 shadow-sm" title="Lokesh (62m - Late)" />

              <div className="absolute bottom-3 left-3 text-[10px] text-slate-400 font-mono">
                {latitude}° N, {longitude}° E
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1">
            <p className="text-[11px]">
              <strong className="text-slate-700">Privacy Safeguard:</strong> Location is queried only at the exact moment of check-in / check-out. No continuous tracking or personal app spying.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
