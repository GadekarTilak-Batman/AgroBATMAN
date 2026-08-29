import React from 'react';
import { UserRole, LanguageCode } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { startListening, speakText, stopSpeaking } from '../utils/speech';
import { useTranslation } from '../context/TranslationContext';
import { useLocation } from '../context/LocationContext';

interface NavbarProps {
  role: UserRole;
  setRole: (role: UserRole) => void;
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  offlineMode: boolean;
  setOfflineMode: (val: boolean) => void;
  onOpenVoice: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  role,
  setRole,
  lang,
  setLang,
  offlineMode,
  setOfflineMode,
  onOpenVoice
}) => {
  const { t, lang: contextLang, setLang: contextSetLang } = useTranslation();
  const activeLang = contextLang || lang;
  const { stationName, isLive, isLocating, detectLocation } = useLocation();

  const handleLangChange = (newLang: LanguageCode) => {
    if (contextSetLang) contextSetLang(newLang);
    if (setLang) setLang(newLang);
  };

  const roleColors: Record<UserRole, string> = {
    farmer: 'bg-emerald-600 text-white border-emerald-500',
    veterinarian: 'bg-blue-600 text-white border-blue-500',
    officer: 'bg-amber-600 text-white border-amber-500',
    admin: 'bg-purple-600 text-white border-purple-500'
  };

  const roleNames: Record<UserRole, string> = {
    farmer: t.roleFarmer,
    veterinarian: t.roleVet,
    officer: t.roleOfficer,
    admin: t.roleAdmin
  };

  return (
    <header className="bg-stone-900 text-white shadow-xl sticky top-0 z-50 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-emerald-600 to-emerald-400 p-2.5 rounded-2xl shadow-lg shadow-emerald-900/40 flex items-center justify-center">
            <i className="fa-solid fa-shield-cat text-white text-2xl"></i>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
                {t.appName}
              </h1>
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30 uppercase tracking-widest">
                v2.0 PRO
              </span>
            </div>
            <p className="text-stone-400 text-xs font-medium tracking-wide hidden sm:block">
              {t.appSubtitle}
            </p>
          </div>
        </div>

        {/* Controls & Tools */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Live GPS Status Button */}
          <button
            onClick={detectLocation}
            disabled={isLocating}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
              isLive
                ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 hover:bg-sky-500/30 shadow-xs shadow-sky-900/50'
                : 'bg-stone-800 text-stone-300 border-stone-700 hover:text-white hover:bg-stone-700'
            }`}
            title="Click to detect your Live Satellite GPS Location"
          >
            <i className={`fa-solid ${isLocating ? 'fa-spinner animate-spin text-amber-400' : isLive ? 'fa-satellite-dish text-sky-400 animate-pulse' : 'fa-location-dot text-amber-500'}`}></i>
            <span className="max-w-[140px] truncate hidden sm:inline">
              {isLocating ? "Locating..." : `📍 ${stationName.split(',')[0]}`}
            </span>
          </button>

          {/* Offline / Online Sync Toggle */}
          <button
            onClick={() => setOfflineMode(!offlineMode)}
            className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${
              offlineMode
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
            }`}
            title={offlineMode ? "Simulated offline TF.js inference active" : "Connected to Gemini Cloud Vision"}
          >
            <span className={`h-2 w-2 rounded-full animate-pulse ${offlineMode ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
            <i className={`fa-solid ${offlineMode ? 'fa-bolt-lightning' : 'fa-cloud'}`}></i>
            <span className="hidden md:inline">{offlineMode ? t.offlineModeBtn : t.cloudSyncBtn}</span>
          </button>

          {/* Voice Assistant Trigger */}
          <button
            onClick={onOpenVoice}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl shadow-md hover:shadow-emerald-900/50 transition-all border border-emerald-400/30"
          >
            <i className="fa-solid fa-microphone text-emerald-200 animate-pulse"></i>
            <span className="hidden sm:inline">{t.voiceAssistant}</span>
          </button>

          {/* Language Switcher */}
          <div className="relative flex items-center bg-stone-800 rounded-xl border border-stone-700 px-2 py-1">
            <i className="fa-solid fa-globe text-stone-400 mr-1.5 text-xs"></i>
            <select
              value={activeLang}
              onChange={(e) => handleLangChange(e.target.value as LanguageCode)}
              className="bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer pr-1"
            >
              <option value="en" className="bg-stone-900 text-white">English</option>
              <option value="hi" className="bg-stone-900 text-white">हिन्दी (Hindi)</option>
              <option value="te" className="bg-stone-900 text-white">తెలుగు (Telugu)</option>
              <option value="ta" className="bg-stone-900 text-white">தமிழ் (Tamil)</option>
              <option value="kn" className="bg-stone-900 text-white">ಕನ್ನಡ (Kannada)</option>
              <option value="mr" className="bg-stone-900 text-white">मराठी (Marathi)</option>
            </select>
          </div>

          {/* Role Portal Switcher */}
          <div className="relative flex items-center bg-stone-800 rounded-xl border border-stone-700 px-2 py-1">
            <i className="fa-solid fa-user-shield text-stone-400 mr-1.5 text-xs"></i>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer pr-1"
            >
              <option value="farmer" className="bg-stone-900 text-white">🚜 {t.roleFarmer}</option>
              <option value="veterinarian" className="bg-stone-900 text-white">🩺 {t.roleVet}</option>
              <option value="officer" className="bg-stone-900 text-white">🏢 {t.roleOfficer}</option>
              <option value="admin" className="bg-stone-900 text-white">⚙️ {t.roleAdmin}</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};
