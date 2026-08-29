import React from 'react';
import { WeatherData, LanguageCode } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { MOCK_WEATHER } from '../utils/mockData';
import { useTranslation } from '../context/TranslationContext';
import { useLocation } from '../context/LocationContext';

interface WeatherWidgetProps {
  lang: LanguageCode;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ lang }) => {
  const { t, lang: contextLang } = useTranslation();
  const currentLang = contextLang || lang;
  const { stationName, weather, isLive, isLocating, status, detectLocation, setStationName, availableStations } = useLocation();

  const riskColors = {
    'High': 'bg-red-500 text-white border-red-600 animate-pulse',
    'Medium': 'bg-amber-500 text-white border-amber-600',
    'Low': 'bg-emerald-500 text-white border-emerald-600'
  }[weather.diseaseRiskIndex];

  const forecastDays = [
    { day: 'Mon', temp: '30°C', rain: '20%', icon: 'fa-sun', cond: 'Sunny' },
    { day: 'Tue', temp: '28°C', rain: '65%', icon: 'fa-cloud-showers-heavy', cond: 'Rain Alert' },
    { day: 'Wed', temp: '27°C', rain: '40%', icon: 'fa-cloud-sun', cond: 'Humid' },
    { day: 'Thu', temp: '29°C', rain: '10%', icon: 'fa-sun', cond: 'Best Spraying' },
    { day: 'Fri', temp: '31°C', rain: '15%', icon: 'fa-cloud', cond: 'Best Irrigation' },
    { day: 'Sat', temp: '30°C', rain: '50%', icon: 'fa-cloud-rain', cond: 'Scattered Rain' },
    { day: 'Sun', temp: '32°C', rain: '20%', icon: 'fa-sun', cond: 'Clear' }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-fadeIn">
      {/* Header Banner */}
      <div className="text-center space-y-3 bg-gradient-to-br from-stone-900 via-sky-950 to-stone-900 text-white p-6 md:p-8 rounded-3xl shadow-xl border border-sky-900/50">
        <span className="bg-sky-500/20 text-sky-300 text-xs font-bold px-3 py-1 rounded-full border border-sky-500/40 uppercase tracking-wider inline-flex items-center gap-1.5">
          <i className="fa-solid fa-cloud-sun-rain"></i>
          {t.mod4Tag}
        </span>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight">
          {t.mod4Title} <span className="text-sky-400">{t.mod4Highlight}</span>
        </h2>
        <p className="text-stone-300 text-sm max-w-2xl mx-auto font-medium">
          {t.mod4Desc}
        </p>
      </div>

      {/* Main Weather Card & Risk Gauge */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Live Weather Metrics */}
        <div className="md:col-span-2 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-stone-200 flex flex-col justify-between space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-4">
            <div className="space-y-2.5 max-w-lg">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Current Farm Station</span>
                {isLive && (
                  <span className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/30 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                    LIVE SATELLITE GPS ACTIVE
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-black text-stone-800 flex items-center gap-2">
                {stationName}
              </h3>
              <p className="text-xs font-semibold text-sky-600 mt-0.5 flex items-center gap-1.5">
                <i className={`fa-solid ${isLocating ? 'fa-spinner animate-spin text-amber-500' : 'fa-satellite-dish'}`}></i>
                <span>{status}</span>
              </p>

              {/* Interactive GPS Button & Station Selector */}
              <div className="flex items-center gap-2 pt-1 flex-wrap">
                <button
                  onClick={detectLocation}
                  disabled={isLocating}
                  className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-xl shadow-md hover:shadow-sky-500/20 transition-all flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                  title="Triangulate GPS coordinates & fetch live meteorological forecast"
                >
                  <i className={`fa-solid ${isLocating ? 'fa-spinner animate-spin' : 'fa-location-crosshairs'}`}></i>
                  <span>{isLocating ? "Detecting GPS..." : "📍 Auto-Detect Live GPS"}</span>
                </button>

                <select
                  value={stationName}
                  onChange={(e) => setStationName(e.target.value)}
                  className="bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all cursor-pointer"
                >
                  <option value={stationName} disabled={!availableStations.includes(stationName)}>
                    {stationName}
                  </option>
                  {availableStations.map((st, i) => (
                    <option key={i} value={st}>
                      🌾 {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="text-right">
              <span className="text-4xl font-black text-stone-900">{weather.temp}°C</span>
              <p className="text-xs font-bold text-stone-500">{weather.condition}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center">
              <i className="fa-solid fa-temperature-half text-amber-500 text-xl mb-1"></i>
              <p className="text-[11px] font-bold text-stone-400 uppercase">{t.mod4Temp}</p>
              <p className="text-lg font-black text-stone-800">{weather.temp}°C</p>
            </div>
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center">
              <i className="fa-solid fa-droplet text-blue-500 text-xl mb-1"></i>
              <p className="text-[11px] font-bold text-stone-400 uppercase">{t.mod4Humidity}</p>
              <p className="text-lg font-black text-stone-800">{weather.humidity}%</p>
            </div>
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center">
              <i className="fa-solid fa-cloud-showers-water text-sky-500 text-xl mb-1"></i>
              <p className="text-[11px] font-bold text-stone-400 uppercase">{t.mod4Rain}</p>
              <p className="text-lg font-black text-stone-800">{weather.rainfallProb}%</p>
            </div>
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center">
              <i className="fa-solid fa-wind text-teal-500 text-xl mb-1"></i>
              <p className="text-[11px] font-bold text-stone-400 uppercase">{t.mod4Wind}</p>
              <p className="text-lg font-black text-stone-800">{weather.windSpeed} km/h</p>
            </div>
          </div>

          {/* Harvest recommendation */}
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 flex items-center gap-3">
            <i className="fa-solid fa-triangle-exclamation text-amber-600 text-2xl flex-shrink-0"></i>
            <div>
              <p className="text-xs font-bold text-amber-950 uppercase tracking-wider">Harvest Alert Recommendation</p>
              <p className="text-xs text-amber-900 font-medium">{weather.harvestRecommendation}</p>
            </div>
          </div>
        </div>

        {/* Disease Risk Index Box */}
        <div className="bg-gradient-to-b from-stone-900 to-stone-950 text-white rounded-3xl p-6 md:p-8 shadow-2xl border border-stone-800 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">{t.mod4RiskTitle}</span>
              <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-ping"></span>
            </div>
            <div className={`px-4 py-2.5 rounded-2xl font-black text-center text-xl shadow-lg border my-3 ${riskColors}`}>
              ⚠️ {weather.diseaseRiskIndex} RISK INDEX
            </div>
            <p className="text-xs text-stone-300 leading-relaxed bg-stone-900/80 p-3.5 rounded-xl border border-stone-800 font-medium">
              {weather.riskReason}
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-stone-800">
            <div className="bg-emerald-950/60 p-3.5 rounded-xl border border-emerald-800/60">
              <p className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <i className="fa-solid fa-spray-can-sparkles"></i>
                {t.bestSpraying}
              </p>
              <p className="text-xs font-bold text-emerald-100 mt-1">{weather.bestSprayingDay}</p>
            </div>

            <div className="bg-blue-950/60 p-3.5 rounded-xl border border-blue-800/60">
              <p className="text-[10px] font-extrabold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                <i className="fa-solid fa-faucet-drip"></i>
                {t.bestIrrigation}
              </p>
              <p className="text-xs font-bold text-blue-100 mt-1">{weather.bestIrrigationDay}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Agricultural Forecast Grid */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-stone-200">
        <h3 className="text-base font-bold text-stone-800 mb-4 flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          <i className="fa-solid fa-calendar-days text-sky-600"></i>
          {t.mod4ForecastTitle}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {forecastDays.map((d, idx) => (
            <div key={idx} className="bg-stone-50 hover:bg-sky-50 p-4 rounded-2xl border border-stone-200/80 hover:border-sky-300 transition-all text-center flex flex-col justify-between space-y-2">
              <span className="font-extrabold text-stone-800 text-xs">{d.day}</span>
              <i className={`fa-solid ${d.icon} text-sky-600 text-2xl my-2`}></i>
              <div>
                <span className="font-black text-stone-900 text-sm block">{d.temp}</span>
                <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded block mt-1">
                  💧 {d.rain} rain
                </span>
                <span className="text-[10px] text-stone-500 font-semibold block mt-1 line-clamp-1">{d.cond}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
