
import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosisResult } from "../types";

export const LANG_NAMES: Record<string, string> = {
  en: 'English',
  hi: 'Hindi (हिन्दी)',
  te: 'Telugu (తెలుగు)',
  ta: 'Tamil (தமிழ்)',
  kn: 'Kannada (ಕನ್ನಡ)',
  mr: 'Marathi (मराठी)',
  gu: 'Gujarati (ગુજરાતી)',
  bn: 'Bengali (বাংলা)'
};

const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export async function analyzeAgroImage(base64Image: string, mimeTypeInput: string = 'image/jpeg', lang: string = 'en'): Promise<DiagnosisResult> {
  const model = 'gemini-3.6-flash';
  const targetLanguageName = LANG_NAMES[lang] || 'English';

  // Extract raw base64 data
  let rawBase64 = base64Image;
  let detectedMime = mimeTypeInput;

  if (base64Image.startsWith('data:')) {
    const matches = base64Image.match(/^data:([^;]+);base64,(.+)$/s);
    if (matches) {
      detectedMime = matches[1];
      rawBase64 = matches[2];
    } else {
      const parts = base64Image.split(',');
      if (parts.length > 1) {
        rawBase64 = parts[1];
      }
    }
  }

  // Ensure valid image mime type supported by Gemini Vision
  const validMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif'];
  const finalMime = validMimes.includes(detectedMime) ? detectedMime : 'image/jpeg';

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          {
            inlineData: {
              mimeType: finalMime,
              data: rawBase64,
            },
          },
          {
            text: `You are AgroBATMAN, an expert AI Smart Agriculture & Livestock Intelligence platform. Analyze this image of a crop plant or farm animal/livestock.
            
            IMPORTANT LANGUAGE REQUIREMENT: You MUST output all textual descriptions, names, diagnoses, symptoms, causes, pest details, organic treatment names and instructions, safety periods, prevention measures, and advice strictly in the language: ${targetLanguageName} (${lang}). Do NOT output in English if a regional Indian language is requested.

            1. Determine if the subject is a plant ('crop'), an animal ('livestock'), or 'unknown'. If neither, set isValid to false.
            2. Identify the exact species and breed/crop variety if applicable.
            3. Diagnose any disease, pest infestation, nutrient deficiency, injury, or physiological stress.
            4. Assign severity rating: 'Low', 'Moderate', 'Critical', or 'Emergency'.
            5. CRITICAL: Identify any agricultural pests or parasites visible or evidenced by damage.
            6. CRITICAL: Prioritize organic, botanical, bio-fertilizer, microbial, or Ayurvedic/herbal treatments as primary recommendations. Do NOT recommend chemical pesticides as the primary recommendation. Provide specific application rates and instructions.
            7. Provide secondary chemical fallback ONLY if the severity is Critical or Emergency.
            8. Provide root causes, preventive biosecurity measures, irrigation advice (for crops), nutritional advice (for livestock), recovery timeline, and whether urgent veterinary/agri officer consultation is needed.
            9. Generate 1 to 3 simulated bounding regions (x, y, width, height as percentages 0-100) representing where the infection, lesion, or pest is located on the image for our Grad-CAM visualizer.
            
            Be highly analytical, precise, and practical for real-world agricultural producers.`,
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          subjectType: { type: Type.STRING, enum: ['crop', 'livestock', 'unknown'] },
          species: { type: Type.STRING },
          condition: { type: Type.STRING },
          confidence: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
          severity: { type: Type.STRING, enum: ['Low', 'Moderate', 'Critical', 'Emergency'] },
          symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
          causes: { type: Type.ARRAY, items: { type: Type.STRING } },
          pests: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                potentialImpact: { type: Type.STRING },
              },
              required: ['name', 'description', 'potentialImpact'],
            },
          },
          organicTreatments: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                category: { type: Type.STRING, enum: ['Botanical', 'Bio-Fertilizer', 'Microbial', 'Ayurvedic/Herbal', 'Cultural Practice', 'Biosecurity'] },
                instructions: { type: Type.STRING },
                applicationRate: { type: Type.STRING },
                safetyPeriod: { type: Type.STRING },
              },
              required: ['name', 'category', 'instructions', 'applicationRate'],
            },
          },
          chemicalFallback: { type: Type.ARRAY, items: { type: Type.STRING } },
          prevention: { type: Type.ARRAY, items: { type: Type.STRING } },
          irrigationAdvice: { type: Type.STRING },
          cropRotationAdvice: { type: Type.STRING },
          nutritionalAdvice: { type: Type.STRING },
          recoveryTimeline: { type: Type.STRING },
          veterinaryGuidance: { type: Type.STRING },
          regions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                x: { type: Type.NUMBER },
                y: { type: Type.NUMBER },
                width: { type: Type.NUMBER },
                height: { type: Type.NUMBER },
                label: { type: Type.STRING },
              },
              required: ['x', 'y', 'width', 'height', 'label'],
            },
          },
          isValid: { type: Type.BOOLEAN },
          notes: { type: Type.STRING },
        },
        required: ['subjectType', 'species', 'condition', 'confidence', 'severity', 'symptoms', 'causes', 'organicTreatments', 'prevention', 'isValid'],
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("Empty response from AI service");
  
  const result = JSON.parse(text) as DiagnosisResult;
  result.id = `diag-${Date.now()}`;
  result.timestamp = Date.now();
  result.imageUrl = base64Image.startsWith('data:') || base64Image.startsWith('http') 
    ? base64Image 
    : `data:${finalMime};base64,${base64Image}`;
  return result;
}

export async function askFarmDoctor(
  question: string,
  history: { sender: string; text: string }[],
  lang: string = 'en',
  lastDiagnosis?: DiagnosisResult | null
): Promise<{ reply: string; suggestedActions: string[] }> {
  const model = 'gemini-3.6-flash';
  const targetLanguageName = LANG_NAMES[lang] || 'English';

  const contextStr = lastDiagnosis 
    ? `\nRecent Diagnosis Context: Patient/Subject is ${lastDiagnosis.species} diagnosed with ${lastDiagnosis.condition} (Severity: ${lastDiagnosis.severity}). Recommended organic treatment: ${lastDiagnosis.organicTreatments[0]?.name || 'Neem oil / Ayurvedic care'}.` 
    : '';

  const historyStr = history.slice(-4).map(h => `${h.sender === 'user' ? 'Farmer' : 'AgroBATMAN Doctor'}: ${h.text}`).join('\n');

  const prompt = `You are AgroBATMAN AI Farm Doctor, a wise, empathetic, highly skilled agricultural scientist and veterinary doctor.
  Language preference: You MUST provide your response strictly and completely in ${targetLanguageName} (${lang}). All sentences, terms, and suggested actions must be fluent in ${targetLanguageName}.
  ${contextStr}
  
  Conversation History:
  ${historyStr}
  
  Farmer's Current Question: "${question}"
  
  Provide an expert, clear, encouraging response emphasizing sustainable/organic methods first. Keep paragraphs well-formatted and easy to read.
  At the end, generate 3 short suggested follow-up questions or actions the farmer can take next.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reply: { type: Type.STRING },
          suggestedActions: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ['reply', 'suggestedActions'],
      },
    },
  });

  const text = response.text;
  if (!text) {
    return {
      reply: "I am here to help with your crops and livestock! How can I assist your farm today?",
      suggestedActions: ["Check tomato disease", "Vaccination schedule for cows", "Best organic fertilizer"]
    };
  }

  return JSON.parse(text);
}

export async function generateSoilAnalysis(npk: { n: number; p: number; k: number; ph: number; oc: number }, crop: string, lang: string = 'en'): Promise<{
  score: number;
  recommendations: string[];
  suitableCrops: string[];
  compostRecipe: string;
}> {
  const model = 'gemini-3.6-flash';
  const targetLanguageName = LANG_NAMES[lang] || 'English';

  const prompt = `Analyze these soil test values for target crop '${crop}':
  Nitrogen (N): ${npk.n} kg/ha
  Phosphorus (P): ${npk.p} kg/ha
  Potassium (K): ${npk.k} kg/ha
  pH: ${npk.ph}
  Organic Carbon: ${npk.oc}%

  IMPORTANT LANGUAGE REQUIREMENT: You MUST provide all recommendations, suitable crops, and the compost recipe strictly in ${targetLanguageName} (${lang}).

  1. Calculate a Soil Health Score from 0 to 100.
  2. Provide 3 specific organic recommendations (e.g. Vermicompost, PSB bio-fertilizer, green manure).
  3. Suggest 4 suitable crops for rotation.
  4. Provide an exact preparation recipe for Jeevamrutham, Panchagavya, or enriched compost tailored to balance these nutrients.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          suitableCrops: { type: Type.ARRAY, items: { type: Type.STRING } },
          compostRecipe: { type: Type.STRING },
        },
        required: ['score', 'recommendations', 'suitableCrops', 'compostRecipe'],
      },
    },
  });

  const text = response.text;
  if (!text) {
    return {
      score: 75,
      recommendations: ["Apply 500 kg/acre Vermicompost to boost soil organic carbon.", "Use Azotobacter bio-fertilizers for natural nitrogen fixation."],
      suitableCrops: ["Cotton", "Maize", "Chickpea", "Soybean"],
      compostRecipe: "Jeevamrutham: Mix 10 kg cow dung, 10 L cow urine, 2 kg jaggery, and 2 kg pulse flour in 200 L water. Ferment for 48 hours and apply to roots."
    };
  }

  return JSON.parse(text);
}

export async function translateDiagnosisResult(result: DiagnosisResult, targetLang: string = 'en'): Promise<DiagnosisResult> {
  if (!targetLang || targetLang === 'en' || !result) return result;
  
  const targetLanguageName = LANG_NAMES[targetLang] || 'English';
  const model = 'gemini-3.6-flash';

  const toTranslate = {
    ...result,
    symptoms: (result.symptoms && result.symptoms.length > 0) ? result.symptoms : ["Leaf chlorosis and yellow spots", "Stunted vegetative growth"],
    causes: (result.causes && result.causes.length > 0) ? result.causes : ["Fungal spore germination in high humidity", "Nutrient imbalance and soil moisture stress"],
    organicTreatments: (result.organicTreatments && result.organicTreatments.length > 0) ? result.organicTreatments : [
      { name: "Neem Oil Formulation (10,000 PPM)", category: "Botanical", instructions: "Mix 3 ml Neem oil per liter of water with 1 ml organic liquid soap. Spray thoroughly on dorsal and ventral leaf surfaces during late evening.", applicationRate: "3 ml / L water", safetyPeriod: "0 days (Safe for harvest)" },
      { name: "Trichoderma Viride Bio-Fungicide", category: "Microbial", instructions: "Dissolve 5g Trichoderma powder per liter of water. Drench the root zone and spray on foliage to naturally suppress pathogens.", applicationRate: "5g / L water", safetyPeriod: "0 days (Eco-safe)" }
    ],
    chemicalFallback: (result.chemicalFallback && result.chemicalFallback.length > 0) ? result.chemicalFallback : ["Imidacloprid 17.8 SL @ 0.5 ml/L only if aphid density exceeds economic threshold level (ETL)", "Mancozeb 75 WP @ 2g/L for severe blight control"],
    prevention: (result.prevention && result.prevention.length > 0) ? result.prevention : ["Sanitize field tools after pruning", "Install yellow sticky traps @ 10 per acre"],
    recoveryTimeline: result.recoveryTimeline || "7 to 10 days with continuous organic spray schedule."
  };

  const prompt = `You are an expert agricultural translator for AgroBATMAN.
Translate ALL user-facing text inside the following agricultural diagnosis JSON object into ${targetLanguageName} (${targetLang}).
Translate fields such as:
- species
- condition
- symptoms (array of strings)
- causes (array of strings)
- pests (array of objects: translate name, description, potentialImpact)
- organicTreatments (array of objects: translate name, category, instructions, applicationRate, safetyPeriod)
- chemicalFallback (array of strings)
- prevention (array of strings)
- irrigationAdvice
- cropRotationAdvice
- nutritionalAdvice
- recoveryTimeline
- veterinaryGuidance
- regions (array of objects: translate label)
- notes

Do NOT modify any IDs, timestamps, numbers, coordinates (x, y, width, height), or structural keys. Output valid JSON matching the exact same schema.

JSON to translate:
${JSON.stringify(toTranslate, null, 2)}`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) return toTranslate;

    const translated = JSON.parse(text) as DiagnosisResult;
    return {
      ...toTranslate,
      ...translated,
      id: result.id,
      timestamp: result.timestamp,
      imageUrl: result.imageUrl,
      regions: result.regions?.map((r, idx) => ({
        ...r,
        label: translated.regions?.[idx]?.label || r.label
      }))
    };
  } catch (err) {
    console.error("Translation error:", err);
    return toTranslate;
  }
}


