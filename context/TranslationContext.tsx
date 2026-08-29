import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { LanguageCode } from '../types';
import { TRANSLATIONS, TranslationDictionary } from '../utils/translations';

export interface QuickStatItem {
  icon: string;
  color?: string;
  title: string;
  desc: string;
}

export interface SampleTranslation {
  crop: string;
  pest: string;
  title?: string;
}

export interface TranslationContextType {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: TranslationDictionary;
  translate: (key: keyof TranslationDictionary | string, fallback?: string) => any;
  getLocalizedSample: (sampleId: string, defaultCrop: string, defaultPest: string) => SampleTranslation;
  getLocalizedCropStats: () => QuickStatItem[];
  getLocalizedLivestockStats: () => QuickStatItem[];
}

const defaultCropStats: QuickStatItem[] = [
  { icon: 'fa-bugs', color: 'text-amber-500', title: 'Pest & Pathogen ID', desc: 'Detect aphids, fall armyworms, blight spores, spider mites & whiteflies.' },
  { icon: 'fa-leaf', color: 'text-emerald-500', title: 'Organic-First Rx', desc: 'Validated Neem formulations, Trichoderma drenching & Jeevamrutham recipes.' },
  { icon: 'fa-chart-area', color: 'text-blue-500', title: 'Grad-CAM Heatmaps', desc: 'Visual AI attention boxes highlight infected leaf zones for precise spraying.' }
];

const defaultLivestockStats: QuickStatItem[] = [
  { icon: 'fa-disease', title: 'Skin & Nodules', desc: 'Lumpy Skin Disease, Ringworm, Mange mites & dermatitis.' },
  { icon: 'fa-paw', title: 'Foot & Hoof Rot', desc: 'Contagious foot rot, FMD blisters & hoof lameness.' },
  { icon: 'fa-head-side-cough', title: 'Respiratory & Eyes', desc: 'Newcastle drooping, pink eye discharge & pneumonia signs.' },
  { icon: 'fa-leaf', title: 'Ayurvedic & Herbal Rx', desc: 'Turmeric-neem wound balms, aloe vera & herbal mineral diets.' }
];

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

interface TranslationProviderProps {
  children: ReactNode;
  initialLang?: LanguageCode;
}

export const TranslationProvider: React.FC<TranslationProviderProps> = ({ children, initialLang = 'en' }) => {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('agro_lang');
      if (saved && ['en', 'hi', 'te', 'ta', 'kn', 'mr'].includes(saved)) {
        return saved as LanguageCode;
      }
    } catch (e) {
      // localStorage might not be available
    }
    return initialLang;
  });

  const setLang = (newLang: LanguageCode) => {
    console.log('[TranslationProvider] setLang called with:', newLang);
    setLangState(newLang);
    try {
      localStorage.setItem('agro_lang', newLang);
      document.documentElement.setAttribute('lang', newLang);
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => {
    console.log('[TranslationProvider] lang state changed to:', lang);
    try {
      document.documentElement.setAttribute('lang', lang);
    } catch (e) {
      // ignore
    }
  }, [lang]);

  const t = useMemo(() => {
    return TRANSLATIONS[lang] || TRANSLATIONS.en;
  }, [lang]);

  console.log('[TranslationProvider] Rendered with lang:', lang, '| appName:', t.appName);

  const translate = (key: keyof TranslationDictionary | string, fallback?: string): any => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    return (dict as any)[key] !== undefined ? (dict as any)[key] : (fallback || key);
  };

  const getLocalizedSample = (sampleId: string, defaultCrop: string, defaultPest: string): SampleTranslation => {
    const sampleMap = t.sampleTranslations as Record<string, SampleTranslation> | undefined;
    if (sampleMap && sampleMap[sampleId]) {
      return sampleMap[sampleId];
    }
    return { crop: defaultCrop, pest: defaultPest };
  };

  const getLocalizedCropStats = (): QuickStatItem[] => {
    if (t.cropStats && Array.isArray(t.cropStats) && t.cropStats.length > 0) {
      return t.cropStats;
    }
    return defaultCropStats;
  };

  const getLocalizedLivestockStats = (): QuickStatItem[] => {
    if (t.livestockStats && Array.isArray(t.livestockStats) && t.livestockStats.length > 0) {
      return t.livestockStats;
    }
    return defaultLivestockStats;
  };

  const value = useMemo(() => ({
    lang,
    setLang,
    t,
    translate,
    getLocalizedSample,
    getLocalizedCropStats,
    getLocalizedLivestockStats
  }), [lang, t]);

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  console.log('[useTranslation] hook called. Context exists:', !!context, '| lang:', context?.lang, '| appName:', context?.t?.appName);
  if (!context) {
    const defaultT = TRANSLATIONS.en;
    return {
      lang: 'en',
      setLang: () => console.warn('useTranslation used outside TranslationProvider'),
      t: defaultT,
      translate: (key: any, fallback?: string) => (defaultT as any)[key] !== undefined ? (defaultT as any)[key] : (fallback || key),
      getLocalizedSample: (_id: string, defaultCrop: string, defaultPest: string) => ({ crop: defaultCrop, pest: defaultPest }),
      getLocalizedCropStats: () => defaultCropStats,
      getLocalizedLivestockStats: () => defaultLivestockStats
    };
  }
  return context;
};
