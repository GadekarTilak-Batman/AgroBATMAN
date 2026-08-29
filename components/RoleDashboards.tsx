import React, { useState } from 'react';
import { UserRole, LanguageCode } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { MOCK_HOTSPOTS } from '../utils/mockData';
import { useTranslation } from '../context/TranslationContext';

interface RoleDashboardsProps {
  role: UserRole;
  setRole: (r: UserRole) => void;
  lang: LanguageCode;
}

export const RoleDashboards: React.FC<RoleDashboardsProps> = ({ role, setRole, lang }) => {
  const { t, lang: contextLang } = useTranslation();
  const currentLang = contextLang || lang;
  const [broadcastMsg, setBroadcastMsg] = useState<string>('');
  const [broadcastSent, setBroadcastSent] = useState<boolean>(false);

  const handleBroadcast = () => {
    if (!broadcastMsg.trim()) return;
    setBroadcastSent(true);
    setTimeout(() => {
      setBroadcastSent(false);
      setBroadcastMsg('');
    }, 4000);
  };

  if (role === 'farmer') {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-stone-200 text-center max-w-2xl mx-auto space-y-4 animate-fadeIn">
        <div className="bg-emerald-100 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto text-emerald-600 text-3xl">
          <i className="fa-solid fa-tractor"></i>
        </div>
        <h3 className="text-2xl font-black text-stone-900">{t.roleFarmerTitle}</h3>
        <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
          {t.roleFarmerSub}
        </p>
        <div className="pt-4 border-t border-stone-100 flex flex-wrap justify-center gap-2">
          <button onClick={() => setRole('veterinarian')} className="bg-stone-100 hover:bg-blue-50 text-stone-700 hover:text-blue-700 font-bold px-4 py-2 rounded-xl text-xs border border-stone-200">
            {t.switchVet}
          </button>
          <button onClick={() => setRole('officer')} className="bg-stone-100 hover:bg-amber-50 text-stone-700 hover:text-amber-700 font-bold px-4 py-2 rounded-xl text-xs border border-stone-200">
            {t.switchOfficer}
          </button>
          <button onClick={() => setRole('admin')} className="bg-stone-100 hover:bg-purple-50 text-stone-700 hover:text-purple-700 font-bold px-4 py-2 rounded-xl text-xs border border-stone-200">
            {t.switchAdmin}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fadeIn">
      {/* Role Banner */}
      <div className={`text-center space-y-3 p-6 md:p-8 rounded-3xl shadow-xl text-white border ${
        role === 'veterinarian' 
          ? 'bg-gradient-to-br from-stone-900 via-blue-950 to-stone-900 border-blue-900/50' 
          : role === 'officer'
          ? 'bg-gradient-to-br from-stone-900 via-amber-950 to-stone-900 border-amber-900/50'
          : 'bg-gradient-to-br from-stone-900 via-purple-950 to-stone-900 border-purple-900/50'
      }`}>
        <span className="bg-white/10 text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20 uppercase tracking-wider inline-flex items-center gap-1.5">
          <i className={`fa-solid ${role === 'veterinarian' ? 'fa-stethoscope' : role === 'officer' ? 'fa-building-columns' : 'fa-server'}`}></i>
          {role === 'veterinarian' ? 'VETERINARIAN CLINICAL PORTAL' : role === 'officer' ? 'DISTRICT AGRI-OFFICER DASHBOARD' : 'SYSTEM ADMINISTRATOR CONSOLE'}
        </span>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight">
          {role === 'veterinarian' ? t.roleVetTitle : role === 'officer' ? t.roleOfficerTitle : t.roleAdminTitle}
        </h2>
        <p className="text-stone-300 text-sm max-w-2xl mx-auto font-medium">
          {role === 'veterinarian' ? t.roleVetSub : role === 'officer' ? t.roleOfficerSub : t.roleAdminSub}
        </p>
      </div>

      {/* Veterinarian Specific Portal */}
      {role === 'veterinarian' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-stone-200 space-y-4">
            <h3 className="font-bold text-stone-900 text-base flex items-center gap-2 border-b border-stone-100 pb-3">
              <i className="fa-solid fa-notes-medical text-blue-600"></i>
              Urgent Livestock Scans Pending Vet Verification
            </h3>
            <div className="space-y-3">
              {[
                { animal: 'Cow (Jersey)', cond: 'Lumpy Skin Disease Suspected', farmer: 'Ramesh K.', loc: 'Anantapur', status: 'Urgent Review' },
                { animal: 'Goat (Osmanabadi)', cond: 'Severe Foot Rot & Lesions', farmer: 'Suresh V.', loc: 'Kurnool', status: 'Verified' },
                { animal: 'Poultry (Broiler)', cond: 'Newcastle Viral Symptoms', farmer: 'Lakshmi P.', loc: 'Warangal', status: 'Prescribed' }
              ].map((item, i) => (
                <div key={i} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-stone-900 text-sm">{item.animal}</span>
                      <span className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded-full">{item.cond}</span>
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">Farmer: {item.farmer} • 📍 {item.loc}</p>
                  </div>
                  <button onClick={() => alert(`Opening medical record for ${item.farmer}'s ${item.animal}. Prescribing Turmeric-Neem paste & anti-inflammatory care.`)} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3.5 py-1.5 rounded-xl text-xs shadow-xs">
                    Inspect &amp; Rx
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-stone-200 space-y-4">
            <h3 className="font-bold text-stone-900 text-base flex items-center gap-2 border-b border-stone-100 pb-3">
              <i className="fa-solid fa-syringe text-teal-600"></i>
              District Cattle Vaccination Schedule (FMD &amp; Brucellosis)
            </h3>
            <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200 text-xs font-medium text-blue-950 space-y-2">
              <p className="font-bold flex items-center gap-1.5">
                <i className="fa-solid fa-calendar-check text-blue-600"></i>
                Upcoming Camp: Kurnool District Sector 4
              </p>
              <p>Over 1,200 cattle scheduled for Foot and Mouth Disease (FMD) booster shots starting next Tuesday. Ensure all farmers are notified via the voice app.</p>
            </div>
            <div className="pt-2">
              <button onClick={() => alert("Triggering automated SMS & Voice reminder call to 1,200 registered livestock farmers.")} className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-extrabold py-3 rounded-2xl shadow-md text-xs">
                Broadcast Voice Vaccination Reminder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Officer Specific Portal */}
      {role === 'officer' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-stone-200 space-y-4">
            <h3 className="font-bold text-stone-900 text-base flex items-center gap-2 border-b border-stone-100 pb-3">
              <i className="fa-solid fa-bullhorn text-amber-600"></i>
              District Epidemic Broadcast System
            </h3>
            <p className="text-xs text-stone-500">Send an emergency outbreak alert to all farmer mobile apps and voice assistants in the selected region.</p>
            
            <textarea
              value={broadcastMsg}
              onChange={(e) => setBroadcastMsg(e.target.value)}
              placeholder="e.g., HIGH ALERT: Fall Armyworm outbreak confirmed in Guntur district. Initiate Neem oil spraying immediately."
              className="w-full bg-stone-100 border border-stone-300 rounded-2xl p-3 text-xs font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500 h-28"
            ></textarea>

            {broadcastSent && (
              <div className="bg-emerald-100 text-emerald-800 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                <i className="fa-solid fa-check-circle"></i>
                <span>Broadcast successfully dispatched to 14,200 registered farmers!</span>
              </div>
            )}

            <button
              onClick={handleBroadcast}
              disabled={!broadcastMsg.trim()}
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-extrabold py-3.5 rounded-2xl shadow-md text-xs disabled:opacity-50"
            >
              🚀 Dispatch Emergency Alert
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-stone-200 space-y-4">
            <h3 className="font-bold text-stone-900 text-base flex items-center gap-2 border-b border-stone-100 pb-3">
              <i className="fa-solid fa-chart-pie text-emerald-600"></i>
              Organic Farming Subsidy &amp; FPO Targets
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                  <span>District Organic Bio-Fertilizer Adoption</span>
                  <span className="text-emerald-600 font-black">78.4% / 85% Target</span>
                </div>
                <div className="w-full bg-stone-100 rounded-full h-3 overflow-hidden border border-stone-200">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-3 rounded-full" style={{ width: '78.4%' }}></div>
                </div>
              </div>

              <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 text-xs font-medium text-emerald-950 space-y-1">
                <p className="font-bold">🌱 PM-PRANAM Bio-Subsidy Scheme</p>
                <p>Over ₹45 Lakhs in organic fertilizer vouchers distributed through 12 FPO Collectives this season.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Specific Portal */}
      {role === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-stone-200 space-y-3">
            <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2 border-b border-stone-100 pb-2">
              <i className="fa-solid fa-server text-purple-600"></i>
              Gemini Vision 3.6 API Health
            </h4>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-stone-500 font-medium">Status:</span>
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">🟢 Online (99.98%)</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-stone-500 font-medium">Avg Inference Latency:</span>
              <span className="font-black text-stone-800">420 ms</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-stone-500 font-medium">Grad-CAM Bounding Box Engine:</span>
              <span className="text-teal-600 font-bold">Active v2.4</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-stone-200 space-y-3">
            <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2 border-b border-stone-100 pb-2">
              <i className="fa-solid fa-bolt-lightning text-amber-500"></i>
              TF.js Edge Offline Caching
            </h4>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-stone-500 font-medium">Offline Model Weight:</span>
              <span className="font-black text-stone-800">14.2 MB (MobileNetV3)</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-stone-500 font-medium">IndexedDB Cache:</span>
              <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">Synced</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-stone-500 font-medium">Supported Offline Classes:</span>
              <span className="text-stone-800 font-bold">38 Crop &amp; Livestock Diseases</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-stone-200 space-y-3">
            <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2 border-b border-stone-100 pb-2">
              <i className="fa-solid fa-globe text-teal-600"></i>
              Multilingual Dictionary Status
            </h4>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-stone-500 font-medium">Languages Active:</span>
              <span className="font-black text-stone-800">6 (EN, HI, TE, TA, KN, MR)</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-stone-500 font-medium">Voice Synthesizer:</span>
              <span className="text-emerald-600 font-bold">Web Speech API Ready</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-stone-500 font-medium">Active User Sessions:</span>
              <span className="font-black text-stone-800">3,412 Farmers Live</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
