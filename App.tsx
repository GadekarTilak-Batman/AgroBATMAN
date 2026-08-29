import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { CropDetector } from './components/CropDetector';
import { LivestockDetector } from './components/LivestockDetector';
import { FarmDoctorChat } from './components/FarmDoctorChat';
import { WeatherWidget } from './components/WeatherWidget';
import { SoilAdvisor } from './components/SoilAdvisor';
import { IrrigationYieldCalc } from './components/IrrigationYieldCalc';
import { HotspotMap } from './components/HotspotMap';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { RoleDashboards } from './components/RoleDashboards';
import { AppState, AppTab, UserRole } from './types';
import { useTranslation } from './context/TranslationContext';

export const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    loading: false,
    result: null,
    error: null,
  });

  const { lang, setLang, t } = useTranslation();
  const [activeTab, setActiveTab] = useState<AppTab>('crop-detect');
  const [role, setRole] = useState<UserRole>('farmer');
  const [offlineMode, setOfflineMode] = useState<boolean>(false);
  const [showVoiceModal, setShowVoiceModal] = useState<boolean>(false);

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'crop-detect':
        return <CropDetector state={state} setState={setState} lang={lang} />;
      case 'livestock-detect':
        return <LivestockDetector state={state} setState={setState} lang={lang} />;
      case 'farm-doctor':
        return <FarmDoctorChat lang={lang} lastDiagnosis={state.result} />;
      case 'weather-risk':
        return <WeatherWidget lang={lang} />;
      case 'soil-health':
        return <SoilAdvisor lang={lang} />;
      case 'irrigation-yield':
        return <IrrigationYieldCalc lang={lang} />;
      case 'gps-hotspots':
        return <HotspotMap lang={lang} />;
      case 'analytics':
        return <AnalyticsDashboard lang={lang} />;
      case 'role-portal':
        return <RoleDashboards role={role} setRole={setRole} lang={lang} />;
      default:
        return <CropDetector state={state} setState={setState} lang={lang} />;
    }
  };

  return (
    <Layout
      role={role}
      setRole={setRole}
      lang={lang}
      setLang={setLang}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      offlineMode={offlineMode}
      setOfflineMode={setOfflineMode}
      onOpenVoice={() => setShowVoiceModal(true)}
    >
      {/* Offline TF.js Mode Notice Banner */}
      {offlineMode && (
        <div className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white px-6 py-3 rounded-2xl shadow-lg mb-8 flex items-center justify-between gap-4 animate-fadeIn border border-amber-400/40">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-white animate-ping"></span>
            <p className="text-xs sm:text-sm font-bold">
              {t.offlineBannerText}
            </p>
          </div>
          <button
            onClick={() => setOfflineMode(false)}
            className="bg-white text-amber-900 text-xs font-extrabold px-3 py-1 rounded-xl shadow-xs hover:bg-amber-100 whitespace-nowrap"
          >
            {t.switchCloudBtn}
          </button>
        </div>
      )}

      {/* Render Current Active Module */}
      <div className="min-h-[600px]">
        {renderActiveModule()}
      </div>

      {/* Voice Assistant Modal Overlay */}
      {showVoiceModal && (
        <FarmDoctorChat
          lang={lang}
          lastDiagnosis={state.result}
          isOpenAsModal={true}
          onCloseModal={() => setShowVoiceModal(false)}
        />
      )}
    </Layout>
  );
};

export default App;
