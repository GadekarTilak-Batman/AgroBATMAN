import React, { useRef, useState } from 'react';
import { AppState, LanguageCode } from '../types';
import { CROP_SAMPLES, SampleImage } from '../data/sampleImages';
import { prepareImageForGemini } from '../utils/imageUtils';
import { analyzeAgroImage } from '../services/geminiService';
import { AnalysisDisplay } from './AnalysisDisplay';
import { useTranslation } from '../context/TranslationContext';

interface CropDetectorProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  lang: LanguageCode;
}

export const CropDetector: React.FC<CropDetectorProps> = ({ state, setState, lang }) => {
  const { t, lang: contextLang, getLocalizedSample, getLocalizedCropStats } = useTranslation();
  const activeLang = contextLang || lang;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showWebcamModal, setShowWebcamModal] = useState<boolean>(false);

  const majorCrops = [
    "Rice", "Wheat", "Cotton", "Maize", "Tomato", "Potato", "Chilli", "Sugarcane", "Banana",
    "Mango", "Papaya", "Grapes", "Onion", "Brinjal", "Soybean", "Groundnut", "Millets", "Pulses", "Coconut", "Citrus"
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({ ...prev, image: reader.result as string, error: null, result: null }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectSample = (sample: SampleImage) => {
    setState(prev => ({ ...prev, image: sample.dataUrl, error: null, result: null }));
  };

  const handleDiagnose = async () => {
    if (!state.image) return;

    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const prepared = await prepareImageForGemini(state.image);
      const result = await analyzeAgroImage(prepared.base64Data, prepared.mimeType, activeLang);
      result.imageUrl = state.image || result.imageUrl;
      setState(prev => ({ ...prev, loading: false, result }));
    } catch (err: any) {
      console.error("Diagnosis error:", err);
      const errorMessage = err?.message || "Failed to analyze crop image. Please try uploading a clearer image.";
      setState(prev => ({ 
        ...prev, 
        loading: false, 
        error: errorMessage
      }));
    }
  };

  const reset = () => {
    setState({
      image: null,
      loading: false,
      result: null,
      error: null,
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSimulateWebcamSnap = () => {
    // Snap the first sample or tomato aphids for simulation
    setShowWebcamModal(false);
    handleSelectSample(CROP_SAMPLES[0]);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {!state.result && (
        <>
          {/* Header Banner */}
          <div className="text-center space-y-3 bg-gradient-to-br from-stone-900 to-emerald-950 text-white p-6 md:p-8 rounded-3xl shadow-xl border border-stone-800">
            <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/40 uppercase tracking-wider inline-flex items-center gap-1.5">
              <i className="fa-solid fa-wheat-awn"></i>
              {t.mod1Tag}
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">
              {t.mod1Title} <span className="text-emerald-400">{t.mod1Highlight}</span>
            </h2>
            <p className="text-stone-300 text-sm max-w-2xl mx-auto font-medium">
              {t.mod1Desc}
            </p>

            {/* Supported Crops Marquee / Badge list */}
            <div className="pt-4 border-t border-stone-800/80 flex flex-wrap justify-center gap-1.5 max-h-24 overflow-y-auto no-scrollbar">
              <span className="text-stone-400 text-[11px] font-bold mr-1 self-center">{t.mod1SupportedLabel}</span>
              {t.cropsList.map((c, i) => (
                <span key={i} className="bg-stone-800/90 text-stone-300 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-stone-700">
                  🌱 {c}
                </span>
              ))}
            </div>
          </div>

          {/* Upload Area */}
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border-2 border-dashed border-stone-300 hover:border-emerald-500 transition-all">
            {!state.image ? (
              <div className="space-y-8">
                <div className="flex flex-col items-center justify-center py-8 space-y-5 text-center">
                  <div className="flex items-center gap-4">
                    <div className="bg-emerald-100 h-20 w-20 rounded-3xl flex items-center justify-center shadow-inner">
                      <i className="fa-solid fa-cloud-arrow-up text-emerald-600 text-3xl"></i>
                    </div>
                    <div className="bg-teal-100 h-20 w-20 rounded-3xl flex items-center justify-center shadow-inner cursor-pointer hover:scale-105 transition-transform" onClick={() => setShowWebcamModal(true)}>
                      <i className="fa-solid fa-camera text-teal-700 text-3xl"></i>
                    </div>
                  </div>
                  <div>
                    <p className="text-stone-800 font-extrabold text-xl mb-1">{t.selectImage}</p>
                    <p className="text-stone-500 text-xs max-w-md mx-auto">
                      {t.mod1DragDrop}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      ref={fileInputRef}
                      className="hidden"
                      id="crop-upload"
                    />
                    <label
                      htmlFor="crop-upload"
                      className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold py-3.5 px-8 rounded-2xl cursor-pointer transition-all shadow-lg hover:shadow-emerald-900/30 flex items-center gap-2 text-sm"
                    >
                      <i className="fa-solid fa-folder-open"></i>
                      <span>{t.mod1Browse}</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowWebcamModal(true)}
                      className="bg-stone-900 hover:bg-stone-800 text-white font-bold py-3.5 px-6 rounded-2xl transition-all shadow-md flex items-center gap-2 text-sm border border-stone-700"
                    >
                      <i className="fa-solid fa-video text-teal-400"></i>
                      <span>{t.mod1LiveCam}</span>
                    </button>
                  </div>
                </div>

                {/* Sample Crop Pest Images */}
                <div className="border-t border-stone-200 pt-6">
                  <p className="text-xs uppercase tracking-wider font-bold text-stone-500 mb-3 text-center flex items-center justify-center gap-2">
                    <i className="fa-solid fa-vial text-emerald-600"></i>
                    {t.mod1TestSamples}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {CROP_SAMPLES.map((sample) => {
                      const loc = getLocalizedSample(sample.id, sample.crop, sample.pest);
                      return (
                        <button
                          key={sample.id}
                          onClick={() => handleSelectSample(sample)}
                          className="group bg-stone-50 hover:bg-emerald-50 p-3 rounded-2xl border border-stone-200 hover:border-emerald-400 transition-all text-left flex flex-col justify-between shadow-xs hover:shadow-md"
                        >
                          <div className="aspect-square w-full rounded-xl overflow-hidden bg-white mb-2 border border-stone-200 flex items-center justify-center">
                            <img src={sample.dataUrl} alt={sample.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          </div>
                          <p className="text-xs font-bold text-stone-800 line-clamp-1 group-hover:text-emerald-700">{loc.crop}</p>
                          <p className="text-[11px] text-stone-500 line-clamp-1">{loc.pest}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative group rounded-2xl overflow-hidden shadow-2xl bg-stone-900 flex justify-center border border-stone-800 max-h-96">
                  <img src={state.image} alt="Crop upload" className="max-h-96 w-auto object-contain" />
                  <button 
                    onClick={reset}
                    className="absolute top-4 right-4 bg-red-600 hover:bg-red-500 text-white h-10 w-10 rounded-full shadow-lg flex items-center justify-center transition-colors font-bold"
                    title="Remove image"
                  >
                    <i className="fa-solid fa-times"></i>
                  </button>
                </div>
                
                {state.loading ? (
                  <div className="flex flex-col items-center justify-center py-8 space-y-4">
                    <div className="relative">
                      <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-500 border-t-transparent"></div>
                      <i className="fa-solid fa-seedling text-emerald-600 absolute inset-0 m-auto flex items-center justify-center animate-bounce"></i>
                    </div>
                    <div className="text-center">
                      <p className="text-stone-900 font-extrabold text-lg animate-pulse">{t.analyzingText}</p>
                      <p className="text-stone-500 text-xs mt-1">{t.mod1AnalyzingSub}</p>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleDiagnose}
                    className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 text-lg"
                  >
                    <i className="fa-solid fa-wand-magic-sparkles text-emerald-200 animate-spin"></i>
                    <span>{t.analyzeButton}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {state.error && (
            <div className="bg-red-50 border border-red-300 text-red-800 p-5 rounded-2xl flex items-center gap-3 shadow-md">
              <i className="fa-solid fa-circle-exclamation text-2xl text-red-600"></i>
              <div>
                <p className="font-bold text-sm">{t.errorScanTitle || "AI Scan Error"}</p>
                <p className="text-xs">{state.error}</p>
              </div>
            </div>
          )}

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getLocalizedCropStats().map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200/80 flex items-start gap-4">
                <div className="bg-stone-100 p-3.5 rounded-2xl">
                  <i className={`fa-solid ${item.icon} ${item.color || 'text-emerald-500'} text-2xl`}></i>
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-sm">{item.title}</h4>
                  <p className="text-stone-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {state.result && (
        <AnalysisDisplay result={state.result} onReset={reset} lang={activeLang} />
      )}

      {/* Simulated Webcam Capture Modal */}
      {showWebcamModal && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 max-w-lg w-full text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500 animate-ping"></span>
                <h3 className="font-bold text-base">{t.camModalTitleCrop || "Live Field Camera Feed"}</h3>
              </div>
              <button onClick={() => setShowWebcamModal(false)} className="text-stone-400 hover:text-white">
                <i className="fa-solid fa-times text-lg"></i>
              </button>
            </div>
            
            <div className="aspect-video bg-stone-950 rounded-2xl border-2 border-dashed border-stone-700 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 via-transparent to-transparent"></div>
              <i className="fa-solid fa-camera-viewfinder text-emerald-400 text-5xl mb-3 animate-pulse"></i>
              <p className="text-xs font-bold text-stone-300">{t.camModalDescCrop || "Aim phone camera at infected leaf or stem"}</p>
              <p className="text-[10px] text-stone-500 mt-1">{t.camModalSub || "AI Auto-Focus & Exposure adjustment active"}</p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowWebcamModal(false)}
                className="flex-1 bg-stone-800 hover:bg-stone-700 text-white font-bold py-3 rounded-xl text-xs"
              >
                {t.camCancel || "Cancel"}
              </button>
              <button
                onClick={handleSimulateWebcamSnap}
                className="flex-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold py-3 px-6 rounded-xl text-xs shadow-lg flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-camera-retro"></i>
                <span>{t.camCaptureCrop || "Capture Field Snapshot"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
