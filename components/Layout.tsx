import React from 'react';
import { AppTab, LanguageCode, UserRole } from '../types';
import { Navbar } from './Navbar';
import { TabNav } from './TabNav';
import { TRANSLATIONS } from '../utils/translations';
import { useTranslation } from '../context/TranslationContext';

interface LayoutProps {
  children: React.ReactNode;
  role: UserRole;
  setRole: (role: UserRole) => void;
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  offlineMode: boolean;
  setOfflineMode: (val: boolean) => void;
  onOpenVoice: () => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  role,
  setRole,
  lang,
  setLang,
  activeTab,
  setActiveTab,
  offlineMode,
  setOfflineMode,
  onOpenVoice
}) => {
  const { t, lang: contextLang } = useTranslation();
  const currentLang = contextLang || lang;

  return (
    <div className="min-h-screen flex flex-col bg-stone-100 text-stone-900 font-sans antialiased selection:bg-emerald-500 selection:text-white">
      {/* Top Navigation Bar */}
      <Navbar
        role={role}
        setRole={setRole}
        lang={lang}
        setLang={setLang}
        offlineMode={offlineMode}
        setOfflineMode={setOfflineMode}
        onOpenVoice={onOpenVoice}
      />

      {/* Module Horizontal Tab Selector */}
      <TabNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        role={role}
      />

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      {/* Floating Emergency Voice Trigger on mobile / desktop bottom right */}
      <div className="fixed bottom-6 right-6 z-40 print:hidden">
        <button
          onClick={onOpenVoice}
          className="group bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 text-white h-16 w-16 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 border-2 border-emerald-300/40"
          title="Speak to AgroBATMAN AI Doctor"
        >
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full animate-ping"></span>
          <i className="fa-solid fa-microphone text-2xl group-hover:animate-bounce"></i>
        </button>
      </div>

      {/* Enterprise Footer */}
      <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 py-12 print:hidden mt-auto">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-600 text-white p-1.5 rounded-lg flex items-center justify-center">
                <i className="fa-solid fa-shield-cat text-lg"></i>
              </div>
              <h4 className="font-black text-white text-lg tracking-tight">AgroBATMAN</h4>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed font-medium">
              {t.footerAbout}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="bg-emerald-950/80 text-emerald-400 text-[10px] font-extrabold px-2 py-1 rounded border border-emerald-800/60">
                {t.orgPriorityBadge}
              </span>
              <span className="bg-blue-950/80 text-blue-400 text-[10px] font-extrabold px-2 py-1 rounded border border-blue-800/60">
                {t.vetCertBadge}
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-2">
            <h5 className="text-white text-xs font-bold uppercase tracking-wider">{t.modListTitle}</h5>
            <ul className="space-y-1.5 text-xs font-medium">
              <li><button onClick={() => setActiveTab('crop-detect')} className="hover:text-emerald-400 transition-colors">🌾 {t.navCrop} ({t.badgeCrops})</button></li>
              <li><button onClick={() => setActiveTab('livestock-detect')} className="hover:text-blue-400 transition-colors">🐄 {t.navLivestock} ({t.badgeAnimals})</button></li>
              <li><button onClick={() => setActiveTab('farm-doctor')} className="hover:text-teal-400 transition-colors">💬 {t.navDoctor}</button></li>
              <li><button onClick={() => setActiveTab('weather-risk')} className="hover:text-sky-400 transition-colors">🌦️ {t.navWeather}</button></li>
              <li><button onClick={() => setActiveTab('soil-health')} className="hover:text-amber-400 transition-colors">🧪 {t.navSoil}</button></li>
            </ul>
          </div>

          {/* Emergency Helplines */}
          <div className="space-y-3">
            <h5 className="text-white text-xs font-bold uppercase tracking-wider">{t.helpListTitle}</h5>
            <div className="bg-stone-900 p-3 rounded-2xl border border-stone-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-stone-300 font-bold">Kisan Call Center:</span>
                <a href="tel:18001801551" className="text-emerald-400 font-extrabold hover:underline">1800-180-1551</a>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-stone-300 font-bold">National Vet Helpline:</span>
                <a href="tel:1962" className="text-blue-400 font-extrabold hover:underline">1962 / 1800-180-[VET]</a>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-stone-300 font-bold">Agri-Officer Support:</span>
                <button onClick={() => setActiveTab('gps-hotspots')} className="text-amber-400 font-bold hover:underline">Find GIS Hub →</button>
              </div>
            </div>
          </div>

          {/* Role Access */}
          <div className="space-y-3">
            <h5 className="text-white text-xs font-bold uppercase tracking-wider">{t.accessListTitle}</h5>
            <p className="text-xs text-stone-400">{t.accessListSub}</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { setRole('farmer'); setActiveTab('crop-detect'); }} className={`p-2 rounded-xl text-[11px] font-bold border transition-all ${role === 'farmer' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-stone-900 text-stone-400 border-stone-800'}`}>
                🚜 {t.roleFarmer}
              </button>
              <button onClick={() => { setRole('veterinarian'); setActiveTab('role-portal'); }} className={`p-2 rounded-xl text-[11px] font-bold border transition-all ${role === 'veterinarian' ? 'bg-blue-600 text-white border-blue-500' : 'bg-stone-900 text-stone-400 border-stone-800'}`}>
                🩺 {t.roleVet}
              </button>
              <button onClick={() => { setRole('officer'); setActiveTab('role-portal'); }} className={`p-2 rounded-xl text-[11px] font-bold border transition-all ${role === 'officer' ? 'bg-amber-600 text-white border-amber-500' : 'bg-stone-900 text-stone-400 border-stone-800'}`}>
                🏢 {t.roleOfficer}
              </button>
              <button onClick={() => { setRole('admin'); setActiveTab('role-portal'); }} className={`p-2 rounded-xl text-[11px] font-bold border transition-all ${role === 'admin' ? 'bg-purple-600 text-white border-purple-500' : 'bg-stone-900 text-stone-400 border-stone-800'}`}>
                ⚙️ {t.roleAdmin}
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <p>© {new Date().getFullYear()} AgroBATMAN Platform. Powered by Google AI Studio Gemini 3.6 Vision Engine &amp; TensorFlow.js Edge.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Protocol</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">PM-PRANAM Bio-Protocol</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
