import React from 'react';
import { AppTab, LanguageCode, UserRole } from '../types';
import { useTranslation } from '../context/TranslationContext';

interface TabNavProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  lang: LanguageCode;
  role: UserRole;
}

export const TabNav: React.FC<TabNavProps> = ({ activeTab, setActiveTab, lang, role }) => {
  const { t, lang: contextLang } = useTranslation();
  const currentLang = contextLang || lang;

  const tabs: { id: AppTab; label: string; icon: string; badge?: string; badgeColor?: string }[] = [
    { id: 'crop-detect', label: t.navCrop, icon: 'fa-wheat-awn', badge: t.badgeCrops, badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    { id: 'livestock-detect', label: t.navLivestock, icon: 'fa-cow', badge: t.badgeAnimals, badgeColor: 'bg-blue-100 text-blue-800 border-blue-300' },
    { id: 'farm-doctor', label: t.navDoctor, icon: 'fa-user-doctor', badge: t.badgeVoice || 'Voice AI', badgeColor: 'bg-teal-100 text-teal-800 border-teal-300' },
    { id: 'weather-risk', label: t.navWeather, icon: 'fa-cloud-sun-rain' },
    { id: 'soil-health', label: t.navSoil, icon: 'fa-flask' },
    { id: 'irrigation-yield', label: t.navIrrigation, icon: 'fa-droplet' },
    { id: 'gps-hotspots', label: t.navHotspots, icon: 'fa-map-location-dot', badge: t.badgeGIS || 'Live GIS', badgeColor: 'bg-red-100 text-red-800 border-red-300' },
    { id: 'analytics', label: t.navAnalytics, icon: 'fa-chart-pie' },
    { id: 'role-portal', label: t.navPortal, icon: 'fa-briefcase', badge: role.toUpperCase(), badgeColor: 'bg-purple-100 text-purple-800 border-purple-300' }
  ];

  return (
    <div className="bg-stone-900/95 border-b border-stone-800 backdrop-blur-md sticky top-[61px] z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5 py-2.5 min-w-max">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950/50 scale-[1.02]'
                    : 'bg-stone-800/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700/60'
                }`}
              >
                <i className={`fa-solid ${tab.icon} ${isActive ? 'text-white' : 'text-emerald-400'}`}></i>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border ${tab.badgeColor || 'bg-stone-700 text-stone-300'}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
