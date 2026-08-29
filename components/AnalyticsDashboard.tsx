import React from 'react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { MOCK_ANALYTICS } from '../utils/mockData';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface AnalyticsDashboardProps {
  lang: LanguageCode;
}

import { useTranslation } from '../context/TranslationContext';

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ lang }) => {
  const { t, lang: contextLang } = useTranslation();
  const currentLang = contextLang || lang;
  const data = MOCK_ANALYTICS || {};
  const totalScans = data.totalScans ?? 14280;
  const organicAdoptionRate = data.organicAdoptionRate ?? 78;
  const waterSavedLiters = data.waterSavedLiters ?? 4250000;
  const activeFarmers = data.activeFarmers ?? 18450;
  const monthlyScans = data.monthlyScans || [];
  const topDiseases = data.topDiseases || [];

  const adoptionData = [
    { name: 'Organic & Botanical Rx', value: organicAdoptionRate, color: '#10b981' },
    { name: 'Chemical Fallback Rx', value: 100 - organicAdoptionRate, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn">
      {/* Header Banner */}
      <div className="text-center space-y-3 bg-gradient-to-br from-stone-900 via-purple-950 to-stone-900 text-white p-6 md:p-8 rounded-3xl shadow-xl border border-purple-900/50">
        <span className="bg-purple-500/20 text-purple-300 text-xs font-bold px-3 py-1 rounded-full border border-purple-500/40 uppercase tracking-wider inline-flex items-center gap-1.5">
          <i className="fa-solid fa-chart-pie"></i>
          {t.mod8Tag}
        </span>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight">
          {t.mod8Title} <span className="text-purple-400">{t.mod8Highlight}</span>
        </h2>
        <p className="text-stone-300 text-sm max-w-2xl mx-auto font-medium">
          {t.mod8Desc}
        </p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: 'fa-wand-magic-sparkles', color: 'text-emerald-500 bg-emerald-50 border-emerald-200', label: 'Total AI Diagnoses', val: totalScans.toLocaleString(), sub: '+18% this month' },
          { icon: 'fa-leaf', color: 'text-teal-600 bg-teal-50 border-teal-200', label: 'Organic Rx Adoption Rate', val: `${organicAdoptionRate}%`, sub: 'Target: >85%' },
          { icon: 'fa-droplet', color: 'text-blue-600 bg-blue-50 border-blue-200', label: 'Est. Water Saved (Liters)', val: `${waterSavedLiters.toLocaleString()} L`, sub: 'Via Drip & Soil Moisture AI' },
          { icon: 'fa-users', color: 'text-purple-600 bg-purple-50 border-purple-200', label: 'Active Farmers Connected', val: activeFarmers.toLocaleString(), sub: 'Across 6 States' }
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl shadow-xl border border-stone-200 flex items-center gap-4">
            <div className={`p-4 rounded-2xl border ${kpi.color}`}>
              <i className={`fa-solid ${kpi.icon} text-2xl`}></i>
            </div>
            <div>
              <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">{kpi.label}</span>
              <span className="text-2xl font-black text-stone-900 block mt-0.5">{kpi.val}</span>
              <span className="text-[10px] font-extrabold text-emerald-600 block mt-0.5">{kpi.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1: Scan Trends & Organic Adoption Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Scan Trends Area Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-stone-200 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <h3 className="text-base font-black text-stone-900 flex items-center gap-2">
                <i className="fa-solid fa-chart-line text-emerald-600"></i>
                Monthly Disease Diagnosis Volume
              </h3>
              <p className="text-xs text-stone-500 font-medium">Comparison of Crop vs Livestock AI scans over the past 6 months.</p>
            </div>
            <span className="bg-stone-100 text-stone-700 text-xs font-bold px-3 py-1 rounded-full">2026 Season</span>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyScans} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCrops" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" />
                <XAxis dataKey="month" stroke="#78716c" fontSize={11} tickLine={false} />
                <YAxis stroke="#78716c" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1917', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="crops" name="🌾 Crop Scans" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCrops)" />
                <Area type="monotone" dataKey="livestock" name="🐄 Livestock Scans" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorLive)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Organic vs Chemical Adoption Pie */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-stone-200 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-black text-stone-900 flex items-center gap-2">
              <i className="fa-solid fa-leaf text-emerald-600"></i>
              Treatment Preference
            </h3>
            <p className="text-xs text-stone-500 font-medium">Farmers selecting organic/botanical remedies over chemical pesticides.</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={adoptionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {adoptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: any) => `${value}%`}
                  contentStyle={{ backgroundColor: '#1c1917', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 border-t border-stone-100 pt-3 text-xs">
            {adoptionData.map((d, i) => (
              <div key={i} className="flex items-center justify-between font-bold">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: d.color }}></span>
                  <span className="text-stone-700">{d.name}</span>
                </span>
                <span className="text-stone-900 font-black">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2: Top Diseases Bar Chart */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-stone-200 space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-base font-black text-stone-900 flex items-center gap-2">
              <i className="fa-solid fa-ranking-star text-amber-500"></i>
              Top Identified Agricultural &amp; Veterinary Conditions
            </h3>
            <p className="text-xs text-stone-500 font-medium">Most frequently diagnosed diseases across field uploads this month.</p>
          </div>
          <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Top 5 Outbreaks</span>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topDiseases} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" horizontal={false} />
              <XAxis type="number" stroke="#78716c" fontSize={11} />
              <YAxis dataKey="name" type="category" stroke="#1c1917" fontSize={11} fontWeight="bold" tickLine={false} />
              <Tooltip 
                formatter={(val: any) => [`${val} Cases`, 'Diagnoses']}
                contentStyle={{ backgroundColor: '#1c1917', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
              />
              <Bar dataKey="cases" fill="#10b981" radius={[0, 8, 8, 0]} name="Active Cases" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
