import React, { useState } from 'react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { generateSoilAnalysis } from '../services/geminiService';
import { speakText } from '../utils/speech';
import { useTranslation } from '../context/TranslationContext';

interface SoilAdvisorProps {
  lang: LanguageCode;
}

export const SoilAdvisor: React.FC<SoilAdvisorProps> = ({ lang }) => {
  const { t, lang: contextLang } = useTranslation();
  const currentLang = contextLang || lang;
  const [npk, setNpk] = useState({ n: 140, p: 25, k: 180, ph: 6.5, oc: 0.65 });
  const [crop, setCrop] = useState<string>('Cotton');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<{
    score: number;
    recommendations: string[];
    suitableCrops: string[];
    compostRecipe: string;
  } | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await generateSoilAnalysis(npk, crop, currentLang);
      setResult(res);
      speakText(`Soil Health Score is ${res.score}. We recommend applying vermicompost and bio fertilizers.`, currentLang);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 border-emerald-500 bg-emerald-50';
    if (score >= 60) return 'text-amber-600 border-amber-500 bg-amber-50';
    return 'text-red-600 border-red-500 bg-red-50';
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-fadeIn">
      {/* Header Banner */}
      <div className="text-center space-y-3 bg-gradient-to-br from-stone-900 via-amber-950 to-stone-900 text-white p-6 md:p-8 rounded-3xl shadow-xl border border-amber-900/50">
        <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/40 uppercase tracking-wider inline-flex items-center gap-1.5">
          <i className="fa-solid fa-flask"></i>
          {t.mod5Tag}
        </span>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight">
          {t.mod5Title} <span className="text-amber-400">{t.mod5Highlight}</span>
        </h2>
        <p className="text-stone-300 text-sm max-w-2xl mx-auto font-medium">
          {t.mod5Desc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Input Card */}
        <div className="md:col-span-5 bg-white rounded-3xl p-6 shadow-xl border border-stone-200 space-y-5">
          <h3 className="text-base font-bold text-stone-800 flex items-center gap-2 border-b border-stone-100 pb-3">
            <i className="fa-solid fa-sliders text-amber-600"></i>
            Input Soil Test Card Parameters
          </h3>

          <div className="space-y-4">
            <div>
              <label htmlFor="soil-crop-select" className="text-xs font-bold text-stone-700 block mb-1">Target Crop Variety</label>
              <select
                id="soil-crop-select"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2.5 text-xs font-bold text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {["Cotton", "Tomato", "Rice (Paddy)", "Maize", "Chilli", "Sugarcane", "Wheat", "Soybean", "Groundnut", "Banana"].map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="npk-n-input" className="text-xs font-bold text-stone-700 block mb-1">Nitrogen (N) kg/ha</label>
                <input
                  id="npk-n-input"
                  type="number"
                  value={npk.n}
                  onChange={(e) => setNpk({ ...npk, n: Number(e.target.value) })}
                  className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-800"
                />
              </div>
              <div>
                <label htmlFor="npk-p-input" className="text-xs font-bold text-stone-700 block mb-1">Phosphorus (P) kg/ha</label>
                <input
                  id="npk-p-input"
                  type="number"
                  value={npk.p}
                  onChange={(e) => setNpk({ ...npk, p: Number(e.target.value) })}
                  className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="npk-k-input" className="text-xs font-bold text-stone-700 block mb-1">Potassium (K) kg/ha</label>
                <input
                  id="npk-k-input"
                  type="number"
                  value={npk.k}
                  onChange={(e) => setNpk({ ...npk, k: Number(e.target.value) })}
                  className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-800"
                />
              </div>
              <div>
                <label htmlFor="npk-ph-input" className="text-xs font-bold text-stone-700 block mb-1">pH Level (0-14)</label>
                <input
                  id="npk-ph-input"
                  type="number"
                  step="0.1"
                  value={npk.ph}
                  onChange={(e) => setNpk({ ...npk, ph: Number(e.target.value) })}
                  className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-800"
                />
              </div>
            </div>

            <div>
              <label htmlFor="npk-oc-input" className="text-xs font-bold text-stone-700 block mb-1">Organic Carbon (OC %)</label>
              <input
                id="npk-oc-input"
                type="number"
                step="0.05"
                value={npk.oc}
                onChange={(e) => setNpk({ ...npk, oc: Number(e.target.value) })}
                className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-800"
              />
              <span className="text-[10px] text-stone-400 mt-1 block">&gt; 0.75% is considered ideal high fertility.</span>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-extrabold py-3.5 rounded-2xl shadow-lg hover:shadow-amber-900/30 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  <span>Computing Soil Health...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                  <span>Generate AI Soil Prescription</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Box */}
        <div className="md:col-span-7 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-stone-200 flex flex-col justify-between space-y-6">
          {!result ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-center space-y-4 text-stone-400">
              <div className="bg-amber-50 w-20 h-20 rounded-full flex items-center justify-center border border-amber-200">
                <i className="fa-solid fa-seedling text-amber-500 text-3xl"></i>
              </div>
              <div>
                <h4 className="font-bold text-stone-700 text-base">No Analysis Generated Yet</h4>
                <p className="text-xs max-w-sm mx-auto mt-1">Adjust NPK values on the left and click "Generate AI Soil Prescription" to compute soil health score &amp; organic recipes.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-fadeIn">
              {/* Score Display */}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-stone-50 p-5 rounded-2xl border border-stone-200">
                <div>
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Overall Soil Fertility</span>
                  <h3 className="text-xl font-black text-stone-900 mt-0.5">Targeting: {crop}</h3>
                  <p className="text-xs text-stone-500">pH {npk.ph} • Organic Carbon {npk.oc}%</p>
                </div>
                <div className={`px-6 py-3 rounded-2xl border-2 text-center shadow-sm ${getScoreColor(result.score)}`}>
                  <span className="text-3xl font-black block leading-none">{result.score}/100</span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">Health Index</span>
                </div>
              </div>

              {/* Organic Recommendations */}
              <div>
                <h4 className="text-sm font-bold text-stone-800 mb-3 flex items-center gap-2 border-l-4 border-emerald-500 pl-3">
                  <i className="fa-solid fa-leaf text-emerald-600"></i>
                  Organic Bio-Fertilizer Recommendations
                </h4>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-200 text-xs font-medium text-emerald-950 flex items-start gap-2.5">
                      <i className="fa-solid fa-check text-emerald-600 font-bold mt-0.5"></i>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compost Recipe */}
              <div className="bg-amber-50 p-5 rounded-2xl border border-amber-200/80 space-y-2">
                <h4 className="text-xs font-extrabold text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                  <i className="fa-solid fa-vial-circle-check text-amber-600"></i>
                  Custom Organic Compost Recipe (Jeevamrutham / Panchagavya)
                </h4>
                <p className="text-xs text-stone-700 leading-relaxed font-medium bg-white p-3.5 rounded-xl border border-amber-100">
                  {result.compostRecipe}
                </p>
              </div>

              {/* Suitable Rotation Crops */}
              <div>
                <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Suitable Rotation Crops</h4>
                <div className="flex flex-wrap gap-2">
                  {result.suitableCrops.map((rc, i) => (
                    <span key={i} className="bg-stone-100 text-stone-800 font-bold text-xs px-3 py-1.5 rounded-xl border border-stone-300">
                      🌱 {rc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
