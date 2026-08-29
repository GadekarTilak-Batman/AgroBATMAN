
export type UserRole = 'farmer' | 'veterinarian' | 'officer' | 'admin';

export type LanguageCode = 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'mr';

export type AppTab = 
  | 'crop-detect' 
  | 'livestock-detect' 
  | 'farm-doctor' 
  | 'weather-risk' 
  | 'soil-health' 
  | 'irrigation-yield' 
  | 'gps-hotspots' 
  | 'analytics' 
  | 'role-portal';

export type SeverityLevel = 'Low' | 'Moderate' | 'Critical' | 'Emergency';

export interface PestInfo {
  name: string;
  description: string;
  potentialImpact: string;
}

export interface RegionOfInterest {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage 0-100
  height: number; // percentage 0-100
  label: string;
}

export interface OrganicTreatment {
  name: string; // e.g. "Neem Oil 10,000 PPM", "Jeevamrutham", "Trichoderma Viride", "Ayurvedic Wound Balm"
  category: 'Botanical' | 'Bio-Fertilizer' | 'Microbial' | 'Ayurvedic/Herbal' | 'Cultural Practice' | 'Biosecurity';
  instructions: string;
  applicationRate: string;
  safetyPeriod?: string;
}

export interface DiagnosisResult {
  id?: string;
  timestamp?: number;
  subjectType: 'crop' | 'livestock' | 'unknown';
  species: string;
  condition: string;
  confidence: 'High' | 'Medium' | 'Low';
  severity: SeverityLevel;
  symptoms: string[];
  causes: string[];
  pests?: PestInfo[];
  organicTreatments: OrganicTreatment[];
  chemicalFallback?: string[]; // secondary advice only if severe
  prevention: string[];
  irrigationAdvice?: string;
  cropRotationAdvice?: string;
  nutritionalAdvice?: string; // livestock
  recoveryTimeline?: string;
  veterinaryGuidance?: string; // livestock or severe crop
  regions?: RegionOfInterest[]; // Simulated Grad-CAM / YOLO bounding regions
  isValid: boolean;
  notes?: string;
  imageUrl?: string;
}

export interface SoilTestRecord {
  id: string;
  date: string;
  sampleName: string;
  nitrogen: number; // kg/ha or ppm
  phosphorus: number;
  potassium: number;
  pH: number;
  organicCarbon: number; // percentage
  moisture: number; // percentage
  score: number; // 0-100
  recommendations: string[];
  suitableCrops: string[];
  compostRecipe: string;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  rainfallProb: number;
  windSpeed: number;
  condition: string;
  diseaseRiskIndex: 'High' | 'Medium' | 'Low';
  riskReason: string;
  bestSprayingDay: string;
  bestIrrigationDay: string;
  harvestRecommendation: string;
}

export interface DiseaseHotspot {
  id: string;
  title: string;
  category: 'crop' | 'livestock';
  species: string;
  disease: string;
  severity: SeverityLevel;
  location: string;
  coordinates: [number, number]; // [lat, lng]
  reportedCases: number;
  dateReported: string;
  status: 'Active Outbreak' | 'Contained' | 'Monitoring';
}

export interface NearbyService {
  id: string;
  name: string;
  type: 'Organic Store' | 'Veterinary Hospital' | 'Seed Center' | 'Soil Lab' | 'Govt Agriculture Office' | 'FPO';
  distance: string;
  address: string;
  phone: string;
  openStatus: string;
  rating: number;
  verified: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  suggestedActions?: string[];
  diagnosisRef?: DiagnosisResult;
}

export interface AppState {
  image: string | null;
  loading: boolean;
  result: DiagnosisResult | null;
  error: string | null;
}

