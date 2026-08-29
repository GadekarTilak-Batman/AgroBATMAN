import React, { useState } from 'react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { useTranslation } from '../context/TranslationContext';

interface IrrigationYieldCalcProps {
  lang: LanguageCode;
}

export const IrrigationYieldCalc: React.FC<IrrigationYieldCalcProps> = ({ lang }) => {
  const { t, lang: contextLang } = useTranslation();
  const currentLang = contextLang || lang;
  
  // State for Irrigation
  const [acres, setAcres] = useState<number>(5);
  const [soilType, setSoilType] = useState<string>('Loam');
  const [method, setMethod] = useState<string>('Drip');
  const [crop, setCrop] = useState<string>('Tomato');

  // State for Revenue / Yield
  const [expectedYieldPerAcre, setExpectedYieldPerAcre] = useState<number>(12); // Tons
  const [pricePerTon, setPricePerTon] = useState<number>(25000); // INR

  // Calculations
  const baseWaterPerAcre = {
    'Tomato': 4000,
    'Rice': 12000,
    'Cotton': 6000,
    'Maize': 5000,
    'Chilli': 4500
  }[crop] || 5000;

  const soilMultiplier = soilType === 'Sandy' ? 1.3 : soilType === 'Clay' ? 0.8 : 1.0;
  const methodEfficiency = method === 'Drip' ? 0.5 : method === 'Sprinkler' ? 0.75 : 1.0;

  const dailyWaterReq = Math.round(acres * baseWaterPerAcre * soilMultiplier * methodEfficiency);
  const floodWaterReq = Math.round(acres * baseWaterPerAcre * soilMultiplier * 1.0);
  const waterSaved = floodWaterReq - dailyWaterReq;

  const totalYield = acres * expectedYieldPerAcre;
  const grossRevenue = totalYield * pricePerTon;

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-fadeIn">
      {/* Header Banner */}
      <div className="text-center space-y-3 bg-gradient-to-br from-stone-900 via-teal-950 to-stone-900 text-white p-6 md:p-8 rounded-3xl shadow-xl border border-teal-900/50">
        <span className="bg-teal-500/20 text-teal-300 text-xs font-bold px-3 py-1 rounded-full border border-teal-500/40 uppercase tracking-wider inline-flex items-center gap-1.5">
          <i className="fa-solid fa-droplet"></i>
          {t.mod6Tag}
        </span>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight">
          {t.mod6Title} <span className="text-teal-400">{t.mod6Highlight}</span>
        </h2>
        <p className="text-stone-300 text-sm max-w-2xl mx-auto font-medium">
          {t.mod6Desc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Irrigation Calculator */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-stone-200 space-y-6">
          <h3 className="text-base font-bold text-stone-800 flex items-center gap-2 border-b border-stone-100 pb-3">
            <i className="fa-solid fa-faucet-drip text-blue-600"></i>
            Smart Irrigation Water Calculator
          </h3>

          <div className="space-y-4">
            <div>
              <label htmlFor="irr-crop" className="text-xs font-bold text-stone-700 block mb-1">Select Crop</label>
              <select
                id="irr-crop"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2.5 text-xs font-bold text-stone-800"
              >
                {['Tomato', 'Rice', 'Cotton', 'Maize', 'Chilli'].map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="irr-acres" className="text-xs font-bold text-stone-700 block mb-1">Field Size (Acres)</label>
                <input
                  id="irr-acres"
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={acres}
                  onChange={(e) => setAcres(Math.max(0.1, Number(e.target.value)))}
                  className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-800"
                />
              </div>
              <div>
                <label htmlFor="irr-soil" className="text-xs font-bold text-stone-700 block mb-1">Soil Type</label>
                <select
                  id="irr-soil"
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-800"
                >
                  <option value="Loam">Loamy (Balanced)</option>
                  <option value="Sandy">Sandy (Fast Drain)</option>
                  <option value="Clay">Clay (Heavy Retain)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="irr-method" className="text-xs font-bold text-stone-700 block mb-1">Irrigation Method</label>
              <select
                id="irr-method"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2.5 text-xs font-bold text-stone-800"
              >
                <option value="Drip">Drip Irrigation (50% Water Savings)</option>
                <option value="Sprinkler">Sprinkler System (25% Savings)</option>
                <option value="Flood">Traditional Flood / Canal</option>
              </select>
            </div>
          </div>

          <div className="bg-blue-50/80 rounded-2xl p-5 border border-blue-200 text-center space-y-2">
            <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">Estimated Daily Water Requirement</span>
            <p className="text-3xl font-black text-blue-950">{dailyWaterReq.toLocaleString()} <span className="text-sm font-bold text-blue-700">Liters / Day</span></p>
            {waterSaved > 0 && (
              <p className="text-xs font-bold text-emerald-700 bg-emerald-100/80 py-1 px-3 rounded-full inline-block border border-emerald-300">
                🌱 Saving {waterSaved.toLocaleString()} L/day compared to flood irrigation!
              </p>
            )}
          </div>
        </div>

        {/* Harvest Revenue & Yield Predictor */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-stone-200 space-y-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-stone-800 flex items-center gap-2 border-b border-stone-100 pb-3">
              <i className="fa-solid fa-coins text-amber-500"></i>
              Harvest Revenue &amp; Mandi Predictor
            </h3>

            <div className="space-y-4 mt-4">
              <div>
                <label htmlFor="yield-per-acre" className="text-xs font-bold text-stone-700 block mb-1">Expected Yield per Acre (Tons)</label>
                <input
                  id="yield-per-acre"
                  type="number"
                  step="0.5"
                  value={expectedYieldPerAcre}
                  onChange={(e) => setExpectedYieldPerAcre(Number(e.target.value))}
                  className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-800"
                />
              </div>

              <div>
                <label htmlFor="price-per-ton" className="text-xs font-bold text-stone-700 block mb-1">Mandi Market Price per Ton (INR ₹)</label>
                <input
                  id="price-per-ton"
                  type="number"
                  step="1000"
                  value={pricePerTon}
                  onChange={(e) => setPricePerTon(Number(e.target.value))}
                  className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-800"
                />
                <span className="text-[10px] text-stone-400 mt-1 block">e.g., ₹25,000 / Ton = ₹2,500 per Quintal.</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-stone-900 to-emerald-950 text-white rounded-2xl p-6 shadow-xl border border-emerald-800 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs font-bold text-stone-400">Total Harvest Volume</span>
              <span className="text-lg font-black text-emerald-400">{totalYield} Tons</span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-stone-300 uppercase tracking-wider block mb-1">Estimated Gross Revenue</span>
              <p className="text-3xl font-black text-emerald-300">₹ {(grossRevenue).toLocaleString()}</p>
              <p className="text-[10px] text-stone-400 mt-1">Based on {acres} acres of {crop} under organic management protocols.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
