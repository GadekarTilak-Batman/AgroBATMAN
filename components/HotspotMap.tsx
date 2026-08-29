import React, { useState } from 'react';
import { DiseaseHotspot, NearbyService, LanguageCode } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { MOCK_HOTSPOTS, MOCK_SERVICES } from '../utils/mockData';
import { useTranslation } from '../context/TranslationContext';
import { useLocation } from '../context/LocationContext';

interface HotspotMapProps {
  lang: LanguageCode;
}

export const HotspotMap: React.FC<HotspotMapProps> = ({ lang }) => {
  const { t, lang: contextLang } = useTranslation();
  const currentLang = contextLang || lang;
  const { stationName, isLive, detectLocation } = useLocation();
  const [filter, setFilter] = useState<'all' | 'crop' | 'livestock'>('all');
  const [selectedServiceType, setSelectedServiceType] = useState<string>('all');
  const [selectedHotspot, setSelectedHotspot] = useState<DiseaseHotspot | null>(MOCK_HOTSPOTS[0]);

  const filteredHotspots = MOCK_HOTSPOTS.filter(h => filter === 'all' || h.type === filter);
  const filteredServices = MOCK_SERVICES.filter(s => selectedServiceType === 'all' || s.type === selectedServiceType);

  const getSeverityBadge = (sev: string) => {
    if (sev === 'High') return 'bg-red-500 text-white animate-pulse';
    if (sev === 'Moderate') return 'bg-amber-500 text-white';
    return 'bg-emerald-500 text-white';
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-fadeIn">
      {/* Header Banner */}
      <div className="text-center space-y-3 bg-gradient-to-br from-stone-900 via-red-950 to-stone-900 text-white p-6 md:p-8 rounded-3xl shadow-xl border border-red-900/50">
        <span className="bg-red-500/20 text-red-300 text-xs font-bold px-3 py-1 rounded-full border border-red-500/40 uppercase tracking-wider inline-flex items-center gap-1.5">
          <i className="fa-solid fa-map-location-dot"></i>
          {t.mod7Tag}
        </span>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight">
          {t.mod7Title} <span className="text-red-400">{t.mod7Highlight}</span>
        </h2>
        <p className="text-stone-300 text-sm max-w-2xl mx-auto font-medium">
          {t.mod7Desc}
        </p>
      </div>

      {/* Map Simulator & Hotspot List */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Simulated GIS Radar Screen */}
        <div className="md:col-span-7 bg-stone-950 rounded-3xl p-6 shadow-2xl border border-stone-800 flex flex-col justify-between min-h-[420px] relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>
          
          <div className="flex flex-wrap items-center justify-between gap-3 z-10 border-b border-stone-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500 animate-ping"></span>
              <span className="text-xs font-black text-white uppercase tracking-wider">
                Live {stationName.split(',')[0]} Agri-GIS Radar
              </span>
              {isLive && (
                <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-500/30">
                  📍 LIVE GPS
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={detectLocation}
                className="bg-stone-800 hover:bg-stone-700 text-sky-400 text-[10px] font-extrabold px-2.5 py-1 rounded-xl border border-stone-700 flex items-center gap-1 transition-all cursor-pointer"
                title="Center radar on my GPS location"
              >
                <i className="fa-solid fa-location-crosshairs"></i>
                <span>Center GPS</span>
              </button>
              <div className="flex gap-1 bg-stone-900 p-1 rounded-xl border border-stone-800">
                {(['all', 'crop', 'livestock'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase transition-all ${
                      filter === f ? 'bg-emerald-600 text-white' : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Simulated Map Pins */}
          <div className="my-auto relative h-64 w-full flex items-center justify-center border border-stone-800/80 rounded-2xl bg-gradient-to-tr from-stone-900 via-stone-950 to-stone-900 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-56 h-56 rounded-full border border-emerald-500/20 animate-ping opacity-30"></div>
              <div className="w-40 h-40 rounded-full border border-emerald-500/30"></div>
            </div>
            
            <p className="text-[11px] font-bold text-stone-600 absolute top-3 left-3">N 15° 49&apos; E 78° 02&apos; (Deccan Plateau Sector)</p>

            {filteredHotspots.map((h, i) => {
              // Position simulation on screen
              const positions = [
                { top: '30%', left: '40%' },
                { top: '65%', left: '25%' },
                { top: '25%', left: '70%' },
                { top: '70%', left: '65%' }
              ];
              const pos = positions[i % positions.length];
              const isSelected = selectedHotspot?.id === h.id;

              return (
                <button
                  key={h.id}
                  onClick={() => setSelectedHotspot(h)}
                  style={{ top: pos.top, left: pos.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-2xl border flex items-center gap-1.5 transition-all shadow-xl z-20 ${
                    isSelected 
                      ? 'bg-red-600 text-white border-white scale-110 shadow-red-500/50' 
                      : 'bg-stone-900/90 text-stone-200 border-stone-700 hover:scale-105'
                  }`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${getSeverityBadge(h.severity)}`}></span>
                  <span className="text-[11px] font-black whitespace-nowrap">{h.disease}</span>
                  <span className="text-[9px] bg-stone-800 px-1.5 py-0.5 rounded text-stone-400">{h.cases}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Hotspot Detail Box */}
          {selectedHotspot && (
            <div className="bg-stone-900/95 border border-stone-800 rounded-2xl p-4 z-10 animate-fadeIn">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-black text-emerald-400">{selectedHotspot.region} • {selectedHotspot.cropOrAnimal}</span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${getSeverityBadge(selectedHotspot.severity)}`}>
                  {selectedHotspot.severity} Alert ({selectedHotspot.cases} cases)
                </span>
              </div>
              <p className="text-xs text-stone-300 font-medium">{selectedHotspot.disease}</p>
              <p className="text-[10px] text-stone-500 mt-1">Recommended Action: Initiate preventative botanical neem sprays &amp; isolation protocols.</p>
            </div>
          )}
        </div>

        {/* Hotspots Feed List */}
        <div className="md:col-span-5 bg-white rounded-3xl p-6 shadow-xl border border-stone-200 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-bold text-stone-800 flex items-center gap-2 border-b border-stone-100 pb-3">
              <i className="fa-solid fa-bell text-red-600"></i>
              District Epidemic Alerts
            </h3>

            <div className="space-y-3 mt-3 max-h-[360px] overflow-y-auto pr-1">
              {filteredHotspots.map((h) => (
                <div
                  key={h.id}
                  onClick={() => setSelectedHotspot(h)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between space-y-2 ${
                    selectedHotspot?.id === h.id 
                      ? 'bg-red-50/80 border-red-300 shadow-sm' 
                      : 'bg-stone-50 hover:bg-stone-100 border-stone-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-xs text-stone-900 flex items-center gap-1.5">
                      <i className={`fa-solid ${h.type === 'livestock' ? 'fa-cow text-blue-600' : 'fa-seedling text-emerald-600'}`}></i>
                      {h.disease}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getSeverityBadge(h.severity)}`}>
                      {h.severity}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium">
                    <span>📍 {h.region} ({h.cropOrAnimal})</span>
                    <span className="font-bold text-stone-700">{h.cases} active farms</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-stone-100 p-3.5 rounded-2xl border border-stone-200 text-center">
            <p className="text-[11px] font-bold text-stone-600">
              💡 Tip: Click on any alert above or map pin to inspect outbreak radius &amp; containment advice.
            </p>
          </div>
        </div>
      </div>

      {/* Nearby Agri-Services Section */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-stone-200 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-4">
          <div>
            <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
              <i className="fa-solid fa-store text-emerald-600"></i>
              Nearby Verified Agri-Services &amp; Organic Centers
            </h3>
            <p className="text-xs text-stone-500 font-medium">Find certified bio-fertilizer stores, veterinary hospitals, FPOs, and soil test labs near your GPS location.</p>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-stone-100 p-1 rounded-xl border border-stone-200">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'organic-store', label: '🌱 Organic Stores' },
              { id: 'vet-hospital', label: '🩺 Vet Hospitals' },
              { id: 'fpo', label: '🤝 FPO Collectives' },
              { id: 'soil-lab', label: '🧪 Soil Labs' }
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedServiceType(s.id)}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                  selectedServiceType === s.id ? 'bg-stone-900 text-white shadow' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredServices.map((srv) => (
            <div key={srv.id} className="bg-stone-50 p-5 rounded-2xl border border-stone-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-extrabold text-stone-900 text-sm">{srv.name}</span>
                    {srv.verified && (
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-500 font-medium">📍 {srv.address}</p>
                </div>
                <span className="bg-white px-2.5 py-1 rounded-xl border border-stone-200 text-xs font-extrabold text-stone-700 whitespace-nowrap shadow-xs">
                  {srv.distance}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-stone-200/60">
                <span className="text-xs font-bold text-teal-700 flex items-center gap-1.5">
                  <i className="fa-solid fa-phone"></i> {srv.phone}
                </span>
                <button
                  onClick={() => alert(`Initiating navigation to ${srv.name} (${srv.address}). Call: ${srv.phone}`)}
                  className="bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <i className="fa-solid fa-directions text-emerald-400"></i>
                  <span>Get Directions</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
