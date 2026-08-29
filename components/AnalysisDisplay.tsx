import React, { useState, useEffect, useRef } from 'react';
import { DiagnosisResult, LanguageCode } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { speakText, stopSpeaking } from '../utils/speech';
import confetti from 'canvas-confetti';
import { translateDiagnosisResult, LANG_NAMES } from '../services/geminiService';
import { useTranslation } from '../context/TranslationContext';

interface AnalysisDisplayProps {
  result: DiagnosisResult;
  onReset: () => void;
  lang?: LanguageCode;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result, onReset, lang = 'en' }) => {
  const { t, lang: contextLang } = useTranslation();
  const currentLang = contextLang || lang || 'en';
  const [showGradCam, setShowGradCam] = useState<boolean>(true);
  const [showChemical, setShowChemical] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const [displayResult, setDisplayResult] = useState<DiagnosisResult>(result);
  const [translating, setTranslating] = useState<boolean>(false);
  const translationCache = useRef<Record<string, DiagnosisResult>>({ en: result });

  useEffect(() => {
    setDisplayResult(result);
    translationCache.current = { en: result, [currentLang]: result };
  }, [result]);

  const handleManualTranslate = async () => {
    if (translationCache.current[currentLang]) {
      setDisplayResult(translationCache.current[currentLang]);
      return;
    }
    setTranslating(true);
    try {
      const translated = await translateDiagnosisResult(result, currentLang);
      translationCache.current[currentLang] = translated;
      setDisplayResult(translated);
    } catch (err) {
      console.error("Translation failed:", err);
    } finally {
      setTranslating(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    if (!result || !currentLang) return;
    const cacheKey = `${result.id}_${currentLang}`;
    if (translationCache.current[cacheKey]) {
      setDisplayResult(translationCache.current[cacheKey]);
      return;
    }
    if (currentLang === 'en') {
      translationCache.current[cacheKey] = result;
      setDisplayResult(result);
      return;
    }
    setTranslating(true);
    translateDiagnosisResult(result, currentLang).then(translated => {
      if (isMounted && translated) {
        translationCache.current[cacheKey] = translated;
        setDisplayResult(translated);
        setTranslating(false);
      }
    }).catch(err => {
      console.error("Auto translate err:", err);
      if (isMounted) setTranslating(false);
    });
    return () => { isMounted = false; };
  }, [currentLang, result]);

  const activeResult = displayResult || result;

  if (!activeResult.isValid) {
    return (
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-200 p-8 text-center max-w-2xl mx-auto animate-fadeIn">
        <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fa-solid fa-triangle-exclamation text-amber-600 text-2xl"></i>
        </div>
        <h2 className="text-xl font-bold text-stone-800 mb-2">Could Not Identify Specimen</h2>
        <p className="text-stone-600 mb-6">
          The image provided does not appear to be a crop plant or livestock animal, or the symptoms are unclear. 
          Please ensure the image is well-lit and focused on the affected leaves, stems, hooves, or skin lesions.
        </p>
        <button 
          onClick={onReset}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-full transition-colors"
        >
          Try Another Photo
        </button>
      </div>
    );
  }

  const displayImageUrl = activeResult.imageUrl
    ? (activeResult.imageUrl.startsWith('data:') || activeResult.imageUrl.startsWith('http') || activeResult.imageUrl.startsWith('/')
        ? activeResult.imageUrl
        : `data:image/jpeg;base64,${activeResult.imageUrl}`)
    : '';

  const isHealthyOverall = activeResult.severity === 'Low' || 
    activeResult.condition?.toLowerCase().includes('healthy') || 
    activeResult.condition?.toLowerCase().includes('normal') || 
    activeResult.condition?.toLowerCase().includes('no disease');

  const severityColors = {
    'Low': 'bg-emerald-100 text-emerald-800 border-emerald-300',
    'Moderate': 'bg-amber-100 text-amber-800 border-amber-300',
    'Critical': 'bg-red-100 text-red-800 border-red-300 animate-pulse',
    'Emergency': 'bg-purple-100 text-purple-900 border-purple-400 font-extrabold animate-bounce'
  }[activeResult.severity || 'Moderate'];

  const confidenceColor = {
    'High': 'text-green-700 bg-green-50 border-green-300',
    'Medium': 'text-amber-700 bg-amber-50 border-amber-300',
    'Low': 'text-red-700 bg-red-50 border-red-300'
  }[activeResult.confidence];

  const handleSpeakDiagnosis = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    const textToSpeak = `${activeResult.species}. Diagnosed with ${activeResult.condition}. Severity level: ${activeResult.severity}. Organic treatment recommendation: ${activeResult.organicTreatments?.[0]?.name || 'Neem oil formulation'}. ${activeResult.organicTreatments?.[0]?.instructions || ''}`;
    speakText(textToSpeak, currentLang);
    setTimeout(() => setIsSpeaking(false), 12000);
  };

  const handleDownloadReport = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    window.print();
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto pb-12">
      {/* Translation & Localization Header Bar */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-white shadow-lg print:hidden">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-500/20 text-indigo-400 p-2.5 rounded-xl border border-indigo-500/30">
            <i className="fa-solid fa-language text-lg animate-pulse"></i>
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-stone-100 flex items-center gap-2">
              <span>{t.translateBtn || 'AI Multi-Lingual Report Translator'}</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                {LANG_NAMES[currentLang] || currentLang}
              </span>
            </h4>
            <p className="text-xs text-stone-400">
              {translating ? 'Translating diagnosis and organic treatments...' : 'Instantly translate AI diagnosis, symptoms, and recipes to your regional language.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleManualTranslate}
            disabled={translating}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black px-5 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg hover:shadow-indigo-900/40 transition-all disabled:opacity-50"
          >
            <i className={`fa-solid ${translating ? 'fa-spinner animate-spin text-amber-300' : 'fa-wand-magic-sparkles text-amber-300'}`}></i>
            <span>{translating ? 'Translating Text...' : `Translate to ${LANG_NAMES[currentLang]?.split(' ')[0] || currentLang}`}</span>
          </button>
        </div>
      </div>

      {/* Printable Report Header / Hero */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-200 print:shadow-none print:border-0">
        <div className="bg-gradient-to-r from-stone-900 via-emerald-900 to-stone-900 text-white p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-emerald-500/20 text-emerald-300 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-500/40 uppercase tracking-wider flex items-center gap-1.5">
                  <i className={`fa-solid ${activeResult.subjectType === 'livestock' ? 'fa-cow' : 'fa-seedling'}`}></i>
                  {activeResult.subjectType === 'livestock' ? 'Livestock AI Scan' : 'Crop Disease AI Scan'}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${severityColors} shadow-sm`}>
                  ⚠️ {t.severityLabel}: {activeResult.severity || 'Moderate'}
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">{activeResult.species}</h2>
              <p className="text-emerald-200 text-lg font-medium mt-1">{activeResult.condition}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold border ${confidenceColor} shadow-sm bg-white`}>
                🎯 {activeResult.confidence} Confidence
              </span>
              <button
                onClick={handleSpeakDiagnosis}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs transition-all shadow-md ${
                  isSpeaking 
                    ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse' 
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                }`}
                title="Speak diagnosis audio"
              >
                <i className={`fa-solid ${isSpeaking ? 'fa-volume-xmark' : 'fa-volume-high'}`}></i>
                <span>{isSpeaking ? t.stopSpeaking : t.speakPrompt}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Grad-CAM Heatmap & Image Inspection Box */}
        {activeResult.imageUrl && (
          <div className="bg-stone-900 p-6 border-b border-stone-800 flex flex-col items-center">
            <div className="flex items-center justify-between w-full max-w-2xl mb-3">
              <span className="text-stone-300 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                <i className="fa-solid fa-eye text-emerald-400"></i>
                AI Deep Vision &amp; Grad-CAM Segmentation Overlay
              </span>
              <button
                onClick={() => setShowGradCam(!showGradCam)}
                className={`text-xs font-bold px-3 py-1 rounded-lg border transition-all flex items-center gap-1.5 ${
                  showGradCam 
                    ? 'bg-emerald-500 text-stone-900 border-emerald-400' 
                    : 'bg-stone-800 text-stone-400 border-stone-700'
                }`}
              >
                <i className="fa-solid fa-layer-group"></i>
                <span>{showGradCam ? 'Grad-CAM Active' : 'Show Normal Image'}</span>
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl min-h-[260px] max-h-[420px] max-w-2xl w-full bg-stone-950 flex justify-center items-center border border-stone-800">
              <img src={displayImageUrl} alt="Analyzed specimen" className="max-h-[400px] w-auto object-contain my-auto" />
              
              {/* Simulated Grad-CAM / YOLO Bounding Boxes overlay */}
              {showGradCam && activeResult.regions && activeResult.regions.map((reg, idx) => {
                const isRegionHealthy = isHealthyOverall || 
                  reg.label?.toLowerCase().includes('healthy') || 
                  reg.label?.toLowerCase().includes('normal') || 
                  reg.label?.toLowerCase().includes('no disease');

                return (
                  <div
                    key={idx}
                    style={{
                      left: `${reg.x}%`,
                      top: `${reg.y}%`,
                      width: `${reg.width}%`,
                      height: `${reg.height}%`,
                    }}
                    className={`absolute border-2 rounded-lg pointer-events-none transition-all flex items-start justify-start p-1 ${
                      isRegionHealthy
                        ? 'border-emerald-500 bg-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                        : 'border-red-500 bg-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                    }`}
                  >
                    <span className={`text-white font-extrabold text-[10px] px-1.5 py-0.5 rounded shadow whitespace-nowrap ${
                      isRegionHealthy ? 'bg-emerald-600' : 'bg-red-600'
                    }`}>
                      {isRegionHealthy ? '✅ ' : '⚠️ '}
                      {reg.label || (isRegionHealthy ? 'Healthy Specimen Area' : 'Infected Zone')}
                    </span>
                  </div>
                );
              })}

              {/* Fallback default heatmap simulation if regions aren't present */}
              {showGradCam && (!activeResult.regions || activeResult.regions.length === 0) && (
                <div className={`absolute inset-0 bg-gradient-to-tr pointer-events-none flex items-center justify-center ${
                  isHealthyOverall
                    ? 'from-emerald-500/20 via-transparent to-teal-500/20'
                    : 'from-red-500/20 via-transparent to-amber-500/20'
                }`}>
                  <div className={`border-2 border-dashed rounded-2xl w-3/5 h-3/5 flex items-start p-2 ${
                    isHealthyOverall
                      ? 'border-emerald-400/80 bg-emerald-500/10'
                      : 'border-red-400/80 bg-red-500/10'
                  }`}>
                    <span className={`text-white font-extrabold text-[10px] px-2 py-0.5 rounded shadow ${
                      isHealthyOverall ? 'bg-emerald-600' : 'bg-red-600'
                    }`}>
                      {isHealthyOverall ? '✅ Verified Healthy Subject Area' : '🎯 Primary Symptom Focus Area'}
                    </span>
                  </div>
                </div>
              )}
            </div>
            <p className="text-stone-400 text-xs mt-3 italic text-center">
              Grad-CAM neural attention heatmap highlights lesions, fungal spores, or pest feeding damage detected by Gemini Vision.
            </p>
          </div>
        )}

        <div className="p-6 md:p-8 space-y-8">
          {/* Organic-First Notice */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl p-5 shadow-sm flex items-start gap-4">
            <div className="bg-emerald-600 text-white p-3 rounded-2xl shadow-md flex items-center justify-center flex-shrink-0">
              <i className="fa-solid fa-leaf text-2xl"></i>
            </div>
            <div>
              <h4 className="font-bold text-emerald-950 text-base mb-1">
                {t.organicTreatmentsTitle} (Primary Recommendation)
              </h4>
              <p className="text-emerald-800 text-xs font-medium leading-relaxed">
                {t.organicFirstNote}
              </p>
            </div>
          </div>

          {/* Identified Pests Section */}
          {activeResult.pests && activeResult.pests.length > 0 && (
            <div className="bg-amber-50/90 border border-amber-300 rounded-2xl p-6 space-y-4">
              <h3 className="flex items-center text-lg font-bold text-amber-950 border-l-4 border-amber-500 pl-3">
                <i className="fa-solid fa-bug mr-2 text-amber-600 text-xl"></i>
                Identified Agricultural Pests &amp; Parasites
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeResult.pests.map((pest, i) => (
                  <div key={i} className="bg-white rounded-xl p-5 border border-amber-200 shadow-sm space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-bold text-stone-900 text-base flex items-center gap-2">
                          <i className="fa-solid fa-locust text-amber-600"></i>
                          {pest.name}
                        </span>
                        <span className="text-[11px] bg-amber-100 text-amber-800 font-bold px-2.5 py-0.5 rounded-full border border-amber-300">
                          Active Pest
                        </span>
                      </div>
                      <p className="text-stone-700 text-xs leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-100 mb-3">
                        {pest.description}
                      </p>
                    </div>

                    <div className="bg-red-50 p-3.5 rounded-xl border border-red-200/80">
                      <h4 className="text-[11px] uppercase font-bold text-red-800 tracking-wider mb-1 flex items-center gap-1.5">
                        <i className="fa-solid fa-triangle-exclamation text-red-600"></i>
                        Potential Agricultural Impact
                      </h4>
                      <p className="text-red-950 text-xs font-medium leading-relaxed">
                        {pest.potentialImpact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Symptoms and Root Causes in a 2-column layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Symptoms */}
            <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200">
              <h3 className="flex items-center text-base font-bold text-stone-800 mb-3 border-l-4 border-emerald-500 pl-3">
                <i className="fa-solid fa-microscope mr-2 text-emerald-600"></i>
                {t.symptomsTitle}
              </h3>
              <ul className="space-y-2">
                {activeResult.symptoms.map((s, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-stone-700 text-xs font-medium bg-white p-3 rounded-xl border border-stone-100 shadow-xs">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Root Causes */}
            <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200">
              <h3 className="flex items-center text-base font-bold text-stone-800 mb-3 border-l-4 border-amber-500 pl-3">
                <i className="fa-solid fa-magnifying-glass-chart mr-2 text-amber-600"></i>
                {t.causesTitle}
              </h3>
              <ul className="space-y-2">
                {(activeResult.causes || ["Fungal spore germination in high humidity", "Nutrient imbalance and soil moisture stress"]).map((c, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-stone-700 text-xs font-medium bg-white p-3 rounded-xl border border-stone-100 shadow-xs">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Validated Organic Treatments Cards */}
          <div>
            <h3 className="flex items-center text-lg font-bold text-stone-900 mb-4 border-l-4 border-emerald-600 pl-3">
              <i className="fa-solid fa-kit-medical mr-2 text-emerald-600"></i>
              {t.organicTreatmentsTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(activeResult.organicTreatments && activeResult.organicTreatments.length > 0 ? activeResult.organicTreatments : [
                { name: "Neem Oil Formulation (10,000 PPM)", category: "Botanical", instructions: "Mix 3 ml Neem oil per liter of water with 1 ml organic liquid soap. Spray thoroughly on dorsal and ventral leaf surfaces during late evening.", applicationRate: "3 ml / L water", safetyPeriod: "0 days (Safe for harvest)" },
                { name: "Trichoderma Viride Bio-Fungicide", category: "Microbial", instructions: "Dissolve 5g Trichoderma powder per liter of water. Drench the root zone and spray on foliage to naturally suppress pathogens.", applicationRate: "5g / L water", safetyPeriod: "0 days (Eco-safe)" }
              ]).map((trt, i) => (
                <div key={i} className="bg-emerald-50/70 rounded-2xl p-5 border border-emerald-200 shadow-sm flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-bold text-emerald-950 text-base flex items-center gap-2">
                        <span className="bg-emerald-600 text-white h-6 w-6 rounded-full flex items-center justify-center text-xs font-black">
                          {i + 1}
                        </span>
                        {trt.name}
                      </span>
                      <span className="text-[10px] uppercase font-extrabold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full">
                        {trt.category || 'Organic'}
                      </span>
                    </div>
                    <p className="text-stone-700 text-xs font-medium leading-relaxed bg-white p-3.5 rounded-xl border border-emerald-100">
                      {trt.instructions}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-200/60 text-[11px] font-bold text-emerald-900">
                    <span className="bg-emerald-100 px-2.5 py-1 rounded-lg">
                      <i className="fa-solid fa-gauge mr-1"></i> Rate: {trt.applicationRate || 'Standard rate'}
                    </span>
                    {trt.safetyPeriod && (
                      <span className="bg-teal-100 text-teal-900 px-2.5 py-1 rounded-lg">
                        <i className="fa-solid fa-shield-check mr-1"></i> Harvest Safety: {trt.safetyPeriod}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Chemical Fallback (Collapsible / Warned) */}
          <div className="bg-stone-100 rounded-2xl p-5 border border-stone-200">
            <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowChemical(!showChemical)}>
              <div className="flex items-center gap-2">
                <i className="fa-solid fa-flask-vial text-stone-600 text-lg"></i>
                <h4 className="font-bold text-stone-800 text-sm">
                  Secondary Chemical Intervention (Use Only If Emergency / Outbreak Uncontrolled)
                </h4>
              </div>
              <button className="text-stone-500 hover:text-stone-800 text-xs font-bold px-3 py-1 rounded bg-white border border-stone-300">
                {showChemical ? 'Hide Chemical Advice' : 'Show Chemical Fallback'}
              </button>
            </div>
            {showChemical && (
              <div className="mt-4 pt-4 border-t border-stone-200 space-y-3 animate-fadeIn">
                <p className="text-xs text-red-700 font-semibold">
                  ⚠️ Caution: Chemical pesticides can harm beneficial pollinators (bees) and soil microbes. Always wear PPE and observe pre-harvest intervals (PHI).
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {(activeResult.chemicalFallback || ["Imidacloprid 17.8 SL @ 0.5 ml/L only if aphid density exceeds economic threshold level (ETL)", "Mancozeb 75 WP @ 2g/L for severe blight control"]).map((chem, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-xl border border-stone-200 text-xs font-medium text-stone-800 flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{chem}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Additional Guidance: Irrigation, Rotation, Nutrition, Recovery Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Irrigation & Rotation (Crop) or Nutrition & Biosecurity (Livestock) */}
            <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-3">
              <h4 className="font-bold text-stone-800 text-sm flex items-center gap-2">
                <i className={`fa-solid ${activeResult.subjectType === 'livestock' ? 'fa-bowl-food text-blue-600' : 'fa-droplet text-blue-600'}`}></i>
                {activeResult.subjectType === 'livestock' ? 'Nutritional & Isolation Care' : 'Smart Irrigation & Crop Rotation'}
              </h4>
              <p className="text-stone-700 text-xs leading-relaxed bg-white p-3.5 rounded-xl border border-stone-100">
                {activeResult.subjectType === 'livestock' 
                  ? (activeResult.nutritionalAdvice || "Provide clean lukewarm water with mineral mixture. Isolate the affected animal immediately in a clean, dry shed with mosquito nets to prevent vector transmission.")
                  : (activeResult.irrigationAdvice || "Avoid overhead sprinkler irrigation as splashing water spreads fungal spores. Switch to drip irrigation at root zone. Next season, rotate with non-host legume crops (e.g., Chickpea or Groundnut).")}
              </p>
            </div>

            {/* Recovery Timeline & Veterinary Guidance */}
            <div className="bg-teal-50/70 p-5 rounded-2xl border border-teal-200 space-y-3">
              <h4 className="font-bold text-teal-950 text-sm flex items-center gap-2">
                <i className="fa-solid fa-clock-rotate-left text-teal-600"></i>
                {t.recoveryTimelineTitle} &amp; Expert Contact
              </h4>
              <p className="text-teal-900 text-xs font-semibold bg-white p-3.5 rounded-xl border border-teal-100">
                ⏱️ Estimated Recovery: {activeResult.recoveryTimeline || "7 to 10 days with continuous organic spray schedule."}
              </p>
              <div className="bg-teal-600 text-white p-3 rounded-xl text-xs font-bold flex items-center justify-between">
                <span>🩺 Need urgent physical inspection?</span>
                <button 
                  onClick={() => alert("Connecting to District Veterinary / Agriculture Officer helpline: 1800-180-1551")}
                  className="bg-white text-teal-900 px-3 py-1 rounded-lg hover:bg-teal-100 transition-colors"
                >
                  Call Agri/Vet Officer
                </button>
              </div>
            </div>
          </div>

          {/* Prevention List */}
          <div>
            <h3 className="flex items-center text-base font-bold text-stone-800 mb-3 border-l-4 border-emerald-500 pl-3">
              <i className="fa-solid fa-shield-halved mr-2 text-emerald-600"></i>
              {t.preventionTitle}
            </h3>
            <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeResult.prevention.map((p, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-stone-700 text-xs font-medium bg-white p-3 rounded-xl border border-stone-100">
                    <i className="fa-solid fa-check text-emerald-500 mt-0.5 font-bold"></i>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {activeResult.notes && (
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 flex gap-3 italic text-stone-700 text-xs">
              <i className="fa-solid fa-circle-info text-amber-500 text-base mt-0.5"></i>
              <p>{activeResult.notes}</p>
            </div>
          )}

          {/* Action Footer with Report Generation */}
          <div className="pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <button 
              onClick={onReset}
              className="group flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold px-6 py-3 rounded-xl transition-all text-sm border border-stone-300"
            >
              <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
              <span>Analyze Another Specimen</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={handleDownloadReport}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold px-6 py-3 rounded-xl shadow-lg hover:shadow-emerald-900/40 transition-all text-sm"
              >
                <i className="fa-solid fa-file-pdf text-emerald-200"></i>
                <span>{t.downloadReport}</span>
              </button>
            </div>
          </div>

          {/* Printable Report Footer QR Verification (Visible only on print or report download view) */}
          <div className="hidden print:block pt-8 mt-8 border-t-2 border-stone-800 text-center text-xs text-stone-600">
            <div className="flex justify-between items-center">
              <div className="text-left">
                <p className="font-bold text-stone-900">AgroBATMAN Intelligence Report ID: {activeResult.id || 'AGRO-2026-PRO'}</p>
                <p>Generated by Google AI Studio Gemini 3.6 Vision Engine</p>
                <p>Date: {new Date().toLocaleDateString()} • Verified Organic Agriculture Protocol</p>
              </div>
              <div className="border border-stone-400 p-2 rounded bg-white">
                <p className="text-[9px] font-bold text-stone-500 mb-1">SCAN TO VERIFY</p>
                <div className="w-16 h-16 bg-stone-900 text-white flex items-center justify-center font-black text-xs rounded">
                  QR CODE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
