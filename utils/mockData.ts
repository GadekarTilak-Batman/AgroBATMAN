import { DiseaseHotspot, NearbyService, WeatherData, SoilTestRecord } from '../types';

export const MOCK_HOTSPOTS: DiseaseHotspot[] = [
  {
    id: 'hs-1',
    title: 'Fall Armyworm Outbreak in Maize',
    category: 'crop',
    species: 'Maize (Zea mays)',
    disease: 'Fall Armyworm Infestation',
    severity: 'Critical',
    location: 'Kurnool District, Andhra Pradesh',
    coordinates: [15.8281, 78.0373],
    reportedCases: 142,
    dateReported: '2026-07-24',
    status: 'Active Outbreak'
  },
  {
    id: 'hs-2',
    title: 'Lumpy Skin Disease Alert in Dairy Cattle',
    category: 'livestock',
    species: 'Cattle (Bos taurus)',
    disease: 'Lumpy Skin Disease Virus',
    severity: 'Emergency',
    location: 'Ahmednagar District, Maharashtra',
    coordinates: [19.0952, 74.7496],
    reportedCases: 89,
    dateReported: '2026-07-23',
    status: 'Active Outbreak'
  },
  {
    id: 'hs-3',
    title: 'Early Blight & Aphid Clusters in Tomato',
    category: 'crop',
    species: 'Tomato (Solanum lycopersicum)',
    disease: 'Early Blight + Green Aphids',
    severity: 'Moderate',
    location: 'Kolar District, Karnataka',
    coordinates: [13.1367, 78.1292],
    reportedCases: 56,
    dateReported: '2026-07-22',
    status: 'Monitoring'
  },
  {
    id: 'hs-4',
    title: 'Newcastle Disease Respiratory Alert',
    category: 'livestock',
    species: 'Poultry / Broiler',
    disease: 'Newcastle Disease (Paramyxovirus)',
    severity: 'Critical',
    location: 'Namakkal District, Tamil Nadu',
    coordinates: [11.2189, 78.1674],
    reportedCases: 230,
    dateReported: '2026-07-25',
    status: 'Active Outbreak'
  },
  {
    id: 'hs-5',
    title: 'Pink Bollworm in Cotton Fields',
    category: 'crop',
    species: 'Cotton (Gossypium)',
    disease: 'Pink Bollworm Infestation',
    severity: 'Moderate',
    location: 'Warangal District, Telangana',
    coordinates: [17.9689, 79.5941],
    reportedCases: 110,
    dateReported: '2026-07-20',
    status: 'Contained'
  }
];

export const MOCK_SERVICES: NearbyService[] = [
  {
    id: 'srv-1',
    name: 'Kisan Bio-Organic Inputs & Neem Solutions',
    type: 'Organic Store',
    distance: '1.8 km',
    address: 'Market Road, Near Grain Yard, Kurnool',
    phone: '+91 98450 11223',
    openStatus: 'Open Now • Closes 8 PM',
    rating: 4.8,
    verified: true
  },
  {
    id: 'srv-2',
    name: 'District Veterinary Hospital & Surgical Care',
    type: 'Veterinary Hospital',
    distance: '2.4 km',
    address: 'Civil Lines, Opp. Bus Stand, Kurnool',
    phone: '+91 8518 223344',
    openStatus: '24/7 Emergency Veterinary Care',
    rating: 4.9,
    verified: true
  },
  {
    id: 'srv-3',
    name: 'AgroBATMAN Certified Soil & Leaf Testing Lab',
    type: 'Soil Lab',
    distance: '3.1 km',
    address: 'Agri Biotech Park, Phase 2, Kurnool',
    phone: '+91 94400 55667',
    openStatus: 'Open Now • Closes 5 PM',
    rating: 4.7,
    verified: true
  },
  {
    id: 'srv-4',
    name: 'Rayalaseema Farmer Producer Organization (FPO)',
    type: 'FPO',
    distance: '4.5 km',
    address: 'Nandyal Highway, Kisan Kendra',
    phone: '+91 91234 88990',
    openStatus: 'Open Now • Closes 6:30 PM',
    rating: 4.6,
    verified: true
  },
  {
    id: 'srv-5',
    name: 'National Seeds Corporation & Organic Depot',
    type: 'Seed Center',
    distance: '5.2 km',
    address: 'APMC Market Yard, Shop 14',
    phone: '+91 8518 245678',
    openStatus: 'Open Now • Closes 7:30 PM',
    rating: 4.8,
    verified: true
  },
  {
    id: 'srv-6',
    name: 'Office of Joint Director of Agriculture (Govt)',
    type: 'Govt Agriculture Office',
    distance: '6.0 km',
    address: 'Collectorate Complex, Block B',
    phone: '+91 8518 221100',
    openStatus: 'Open (Govt Hours 10 AM - 5 PM)',
    rating: 4.5,
    verified: true
  }
];

export const MOCK_WEATHER: WeatherData = {
  temp: 29.5,
  humidity: 82,
  rainfallProb: 65,
  windSpeed: 14.2,
  condition: 'Humid & Overcast (Pre-Monsoon)',
  diseaseRiskIndex: 'High',
  riskReason: 'High humidity (>80%) and moderate temperatures create ideal breeding conditions for fungal spores (Early Blight, Powdery Mildew) and rapid aphid multiplication.',
  bestSprayingDay: 'Thursday Morning (Low wind <8 km/h, no rain expected)',
  bestIrrigationDay: 'Friday Evening (Post rain check)',
  harvestRecommendation: 'Delay grain harvest by 3 days due to 65% rain probability tomorrow.'
};

export const MOCK_SOIL_RECORDS: SoilTestRecord[] = [
  {
    id: 'soil-101',
    date: '2026-07-15',
    sampleName: 'North Field (Black Cotton Soil)',
    nitrogen: 210, // kg/ha (Moderate)
    phosphorus: 18, // kg/ha (Low)
    potassium: 340, // kg/ha (High)
    pH: 7.8, // slightly alkaline
    organicCarbon: 0.52, // % (Needs improvement)
    moisture: 24,
    score: 72,
    recommendations: [
      'Apply 500 kg/acre enriched Vermicompost or Cow Dung Compost to boost Organic Carbon above 0.75%.',
      'Incorporate Phosphate Solubilizing Bacteria (PSB) bio-fertilizer @ 2 kg/acre with FYM to release fixed phosphorus.',
      'Use green manure crop (Dhaincha / Sunnhemp) in crop rotation before next cotton sowing to balance soil pH.'
    ],
    suitableCrops: ['Cotton (Gossypium)', 'Bengal Gram (Chickpea)', 'Sorghum (Jowar)', 'Sunflower'],
    compostRecipe: 'Jeevamrutham Recipe: 10 kg native cow dung, 10 L cow urine, 2 kg jaggery, 2 kg pulse flour, and handful of undisturbed farm soil fermented in 200 L water for 48 hours. Apply via drip or soil drenching.'
  }
];

export const MOCK_ANALYTICS = {
  totalScans: 14280,
  organicAdoptionRate: 78,
  waterSavedLiters: 4250000,
  activeFarmers: 18450,
  monthlyScans: [
    { month: 'Feb', crops: 1200, livestock: 450 },
    { month: 'Mar', crops: 1800, livestock: 620 },
    { month: 'Apr', crops: 2100, livestock: 890 },
    { month: 'May', crops: 2900, livestock: 1100 },
    { month: 'Jun', crops: 3400, livestock: 1450 },
    { month: 'Jul', crops: 4200, livestock: 1800 }
  ],
  topDiseases: [
    { name: 'Fall Armyworm', cases: 142 },
    { name: 'Aphids / Whitefly', cases: 118 },
    { name: 'Lumpy Skin (Cattle)', cases: 89 },
    { name: 'Early Blight', cases: 76 },
    { name: 'Foot Rot (Goat)', cases: 64 },
    { name: 'Newcastle (Poultry)', cases: 52 }
  ],
  diseaseFrequency: [
    { name: 'Fall Armyworm', count: 142, type: 'Crop' },
    { name: 'Aphids / Whitefly', count: 118, type: 'Crop' },
    { name: 'Lumpy Skin (Cattle)', count: 89, type: 'Livestock' },
    { name: 'Early Blight', count: 76, type: 'Crop' },
    { name: 'Foot Rot (Goat)', count: 64, type: 'Livestock' },
    { name: 'Newcastle (Poultry)', count: 52, type: 'Livestock' }
  ],
  healthTrends: [
    { month: 'Feb', cropHealth: 78, livestockHealth: 84, organicAdoption: 62 },
    { month: 'Mar', cropHealth: 81, livestockHealth: 82, organicAdoption: 68 },
    { month: 'Apr', cropHealth: 75, livestockHealth: 79, organicAdoption: 74 },
    { month: 'May', cropHealth: 84, livestockHealth: 88, organicAdoption: 81 },
    { month: 'Jun', cropHealth: 88, livestockHealth: 91, organicAdoption: 87 },
    { month: 'Jul', cropHealth: 92, livestockHealth: 93, organicAdoption: 94 }
  ],
  yieldComparison: [
    { crop: 'Maize', organicYield: 28, chemicalYield: 26, unit: 'qtl/acre' },
    { crop: 'Tomato', organicYield: 180, chemicalYield: 175, unit: 'qtl/acre' },
    { crop: 'Cotton', organicYield: 12, chemicalYield: 11.5, unit: 'qtl/acre' },
    { crop: 'Groundnut', organicYield: 14, chemicalYield: 13, unit: 'qtl/acre' }
  ]
};
