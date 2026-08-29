import { LanguageCode } from '../types';

export interface TranslationDictionary {
  appName: string;
  appSubtitle: string;
  navCrop: string;
  navLivestock: string;
  navDoctor: string;
  navWeather: string;
  navSoil: string;
  navIrrigation: string;
  navHotspots: string;
  navAnalytics: string;
  navPortal: string;
  roleFarmer: string;
  roleVet: string;
  roleOfficer: string;
  roleAdmin: string;
  offlineMode: string;
  onlineMode: string;
  selectImage: string;
  analyzeButton: string;
  analyzingText: string;
  organicFirstNote: string;
  severityLabel: string;
  confidenceLabel: string;
  symptomsTitle: string;
  causesTitle: string;
  organicTreatmentsTitle: string;
  preventionTitle: string;
  recoveryTimelineTitle: string;
  downloadReport: string;
  printReport: string;
  voiceAssistant: string;
  speakPrompt: string;
  stopSpeaking: string;
  weatherRiskTitle: string;
  bestSpraying: string;
  bestIrrigation: string;
  soilScore: string;
  calcYield: string;

  // Module 1: Crop AI
  mod1Tag: string;
  mod1Title: string;
  mod1Highlight: string;
  mod1Desc: string;
  mod1SupportedLabel: string;
  mod1DragDrop: string;
  mod1Browse: string;
  mod1LiveCam: string;
  mod1TestSamples: string;
  mod1AnalyzingSub: string;
  cropsList: string[];

  // Module 2: Livestock AI
  mod2Tag: string;
  mod2Title: string;
  mod2Highlight: string;
  mod2Desc: string;
  mod2SupportedLabel: string;
  mod2TestSamples: string;
  mod2Analyzing: string;
  mod2AnalyzingSub: string;
  animalsList: string[];

  // Module 3: AI Farm Doctor
  mod3Tag: string;
  mod3Title: string;
  mod3Highlight: string;
  mod3Desc: string;
  mod3Placeholder: string;
  mod3Send: string;
  mod3Clear: string;
  mod3QuickQ: string;
  mod3Q1: string;
  mod3Q2: string;
  mod3Q3: string;
  mod3Q4: string;

  // Module 4: Weather & Risk
  mod4Tag: string;
  mod4Title: string;
  mod4Highlight: string;
  mod4Desc: string;
  mod4LiveMetrics: string;
  mod4Temp: string;
  mod4Humidity: string;
  mod4Wind: string;
  mod4Rain: string;
  mod4RiskTitle: string;
  mod4RiskAlert: string;
  mod4RiskDesc: string;
  mod4ForecastTitle: string;

  // Module 5: Soil Health
  mod5Tag: string;
  mod5Title: string;
  mod5Highlight: string;
  mod5Desc: string;
  mod5ScoreTitle: string;
  mod5PhLabel: string;
  mod5OrganicLabel: string;
  mod5RecTitle: string;

  // Module 6: Irrigation & Yield
  mod6Tag: string;
  mod6Title: string;
  mod6Highlight: string;
  mod6Desc: string;
  mod6CalcBtn: string;
  mod6EstYield: string;
  mod6EstRevenue: string;
  mod6WaterSaved: string;

  // Module 7: GPS Hotspots
  mod7Tag: string;
  mod7Title: string;
  mod7Highlight: string;
  mod7Desc: string;
  mod7ReportBtn: string;
  mod7ActiveAlerts: string;

  // Module 8: Analytics
  mod8Tag: string;
  mod8Title: string;
  mod8Highlight: string;
  mod8Desc: string;
  mod8TotalScans: string;
  mod8OrganicAdoption: string;
  mod8ResolvedCases: string;
  mod8TopDiseases: string;

  // Module 9: Role Portals
  roleVetTitle: string;
  roleVetSub: string;
  roleOfficerTitle: string;
  roleOfficerSub: string;
  roleAdminTitle: string;
  roleAdminSub: string;
  roleFarmerTitle: string;
  roleFarmerSub: string;
  switchVet: string;
  switchOfficer: string;
  switchAdmin: string;

  // Tab badges
  badgeCrops: string;
  badgeAnimals: string;
  badgeVoice: string;
  badgeGIS: string;

  // Footer & Offline
  offlineBannerText: string;
  switchCloudBtn: string;
  footerAbout: string;
  orgPriorityBadge: string;
  vetCertBadge: string;
  modListTitle: string;
  helpListTitle: string;
  accessListTitle: string;
  accessListSub: string;
  cropStats?: Array<{ icon: string; color?: string; title: string; desc: string }>;
  livestockStats?: Array<{ icon: string; title: string; desc: string }>;
  sampleTranslations?: Record<string, { crop: string; pest: string }>;
  camModalTitleCrop?: string;
  camModalDescCrop?: string;
  camModalTitleVet?: string;
  camModalDescVet?: string;
  camModalSub?: string;
  camCancel?: string;
  camCaptureCrop?: string;
  camCaptureVet?: string;
  errorScanTitle?: string;
  errorVetScanTitle?: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    appName: "AgroBATMAN",
    appSubtitle: "AI Smart Agriculture & Livestock Intelligence Platform",
    navCrop: "Crop AI",
    navLivestock: "Livestock AI",
    navDoctor: "AI Farm Doctor",
    navWeather: "Weather & Risk",
    navSoil: "Soil Health",
    navIrrigation: "Irrigation & Yield",
    navHotspots: "GPS Outbreak Map",
    navAnalytics: "Analytics",
    navPortal: "Role Dashboard",
    roleFarmer: "Farmer",
    roleVet: "Veterinarian",
    roleOfficer: "Agri Officer",
    roleAdmin: "Admin",
    offlineMode: "Offline Mode (TF.js Sync Active)",
    onlineMode: "Online & Cloud Synchronized",
    selectImage: "Select or Upload Photo",
    analyzeButton: "Start AI Diagnosis",
    analyzingText: "Running Deep Vision Scan & Grad-CAM Analysis...",
    organicFirstNote: "🌱 Organic & Sustainable First: Eco-friendly botanical and herbal formulations are prioritized.",
    severityLabel: "Severity Rating",
    confidenceLabel: "AI Confidence",
    symptomsTitle: "Observed Symptoms & Diagnosis",
    causesTitle: "Root Causes & Transmission",
    organicTreatmentsTitle: "Validated Organic Treatments & Care",
    preventionTitle: "Preventive Biosecurity Measures",
    recoveryTimelineTitle: "Estimated Recovery Timeline",
    downloadReport: "Download PDF Report + QR",
    printReport: "Print Summary",
    voiceAssistant: "AI Voice Assistant",
    speakPrompt: "Tap to Speak Question",
    stopSpeaking: "Stop Audio",
    weatherRiskTitle: "Disease Risk Index",
    bestSpraying: "Best Spraying Day",
    bestIrrigation: "Best Irrigation Day",
    soilScore: "Soil Health Score",
    calcYield: "Predict Yield & Revenue",

    mod1Tag: "MODULE 1 • AI CROP DISEASE & PEST DETECTION",
    mod1Title: "Scan & Diagnose ",
    mod1Highlight: "Crop Health",
    mod1Desc: "Upload leaf, stem, or fruit images. Our AI Vision Engine identifies pests, bacterial/fungal infections, and prescribes organic-first botanical treatments.",
    mod1SupportedLabel: "20+ Supported Crops:",
    mod1DragDrop: "Drag and drop high-resolution photos of infected foliage, or use live field camera / drone imaging.",
    mod1Browse: "Browse Files",
    mod1LiveCam: "Live Camera Scan",
    mod1TestSamples: "Or test instantly with verified field samples:",
    mod1AnalyzingSub: "Generating Grad-CAM segmentation, pest severity & organic prescriptions...",
    cropsList: ["Rice", "Wheat", "Cotton", "Maize", "Tomato", "Potato", "Chilli", "Sugarcane", "Banana", "Mango", "Papaya", "Grapes", "Onion", "Brinjal", "Soybean", "Groundnut", "Millets", "Pulses", "Coconut", "Citrus"],

    mod2Tag: "MODULE 2 • AI LIVESTOCK DISEASE & VETERINARY DIAGNOSTICS",
    mod2Title: "Veterinary Scan for ",
    mod2Highlight: "Farm Animals",
    mod2Desc: "Upload photos of skin lesions, eye discharge, hoof inflammation, or mouth symptoms. Our AI diagnoses viral/bacterial infections and prescribes Ayurvedic & herbal veterinary remedies.",
    mod2SupportedLabel: "11+ Supported Animals:",
    mod2TestSamples: "Or test instantly with verified veterinary clinical samples:",
    mod2Analyzing: "Running Veterinary Diagnostic Scan...",
    mod2AnalyzingSub: "Grading lesion severity, identifying viral indicators & preparing Ayurvedic prescriptions...",
    animalsList: ["Cow (Cattle)", "Buffalo", "Goat", "Sheep", "Horse", "Pig", "Dog", "Poultry (Chicken)", "Duck", "Rabbit", "Camel"],

    mod3Tag: "MODULE 3 • 24/7 VOICE & CHAT ASSISTANT",
    mod3Title: "AI Farm Doctor & ",
    mod3Highlight: "Botanical Consultant",
    mod3Desc: "Ask anything about organic crop protection, Ayurvedic cattle care, soil nutrition, or government agricultural subsidies.",
    mod3Placeholder: "Ask about Fall Armyworm, Cow FMD, organic neem spray, or weather...",
    mod3Send: "Send",
    mod3Clear: "Clear Chat",
    mod3QuickQ: "Suggested Quick Questions:",
    mod3Q1: "How do I prepare organic Neem oil spray for aphids?",
    mod3Q2: "What is the Ayurvedic remedy for cow foot rot?",
    mod3Q3: "How to treat yellow leaf curl virus in tomatoes naturally?",
    mod3Q4: "What are the benefits of Jeevamrutham for soil health?",

    mod4Tag: "MODULE 4 • AGRO-METEOROLOGY & DISEASE RISK FORECAST",
    mod4Title: "Weather Intelligence & ",
    mod4Highlight: "Risk Index",
    mod4Desc: "Real-time agricultural weather tracking. High humidity >80% combined with warm temperatures triggers fungal blight and insect breeding alerts.",
    mod4LiveMetrics: "Live Weather Metrics",
    mod4Temp: "Temperature",
    mod4Humidity: "Humidity",
    mod4Wind: "Wind Speed",
    mod4Rain: "Rain Chance",
    mod4RiskTitle: "Disease Risk Index",
    mod4RiskAlert: "High Fungal & Blight Risk Warning",
    mod4RiskDesc: "High humidity (>85%) and moderate temperatures create ideal conditions for Late Blight and Powdery Mildew. Avoid evening overhead irrigation and apply preventive copper or neem sprays within 48 hours.",
    mod4ForecastTitle: "7-Day Agro-Meteorology & Spraying Forecast",

    mod5Tag: "MODULE 5 • SOIL TESTING & NUTRITION ADVISOR",
    mod5Title: "Soil NPK & ",
    mod5Highlight: "Micronutrient Hub",
    mod5Desc: "Analyze soil test reports (pH, Nitrogen, Phosphorus, Potassium) to receive customized organic fertilizer and bio-inoculant dosing schedules.",
    mod5ScoreTitle: "Overall Soil Quality Score",
    mod5PhLabel: "pH Level (Neutral / Optimal)",
    mod5OrganicLabel: "Organic Matter",
    mod5RecTitle: "Organic Fertilizer Recommendations & Dosing",

    mod6Tag: "MODULE 6 • SMART WATER MANAGEMENT & FINANCIAL FORECAST",
    mod6Title: "Smart Irrigation Scheduling & ",
    mod6Highlight: "Yield Revenue Calculator",
    mod6Desc: "Optimize water usage with evapotranspiration calculations and forecast crop revenue based on current Mandi market prices.",
    mod6CalcBtn: "Calculate Water & Revenue",
    mod6EstYield: "Estimated Total Yield",
    mod6EstRevenue: "Estimated Market Revenue",
    mod6WaterSaved: "Water Saved via Drip/Sprinkler",

    mod7Tag: "MODULE 7 • LIVE GIS EPIDEMIC SURVEILLANCE",
    mod7Title: "Live GIS Epidemic & ",
    mod7Highlight: "Pest Outbreak Hotspots",
    mod7Desc: "Real-time surveillance map tracking Fall Armyworm, Lumpy Skin Disease, and Locust swarms across regional districts.",
    mod7ReportBtn: "🚨 Report Local Outbreak",
    mod7ActiveAlerts: "Active District Outbreaks",

    mod8Tag: "MODULE 8 • PLATFORM INTELLIGENCE & DISEASE STATS",
    mod8Title: "Regional Agricultural Telemetry & ",
    mod8Highlight: "Disease Trends",
    mod8Desc: "Aggregated insights from over 14,000 AI scans across crop and livestock sectors.",
    mod8TotalScans: "Total AI Scans Conducted",
    mod8OrganicAdoption: "Organic Remedy Adoption",
    mod8ResolvedCases: "Cases Successfully Resolved",
    mod8TopDiseases: "Top Diagnosed Crop & Livestock Diseases",

    roleVetTitle: "Livestock Health & Vaccination Command",
    roleVetSub: "Review emergency cattle scans, manage FMD vaccination schedules, and verify Ayurvedic prescriptions.",
    roleOfficerTitle: "Regional Disease Containment & Subsidy Portal",
    roleOfficerSub: "Broadcast district-wide disease warnings, track organic farming KPIs, and allocate FPO bio-fertilizer subsidies.",
    roleAdminTitle: "Platform Health & API Telemetry",
    roleAdminSub: "Monitor Gemini Vision API latencies, TF.js edge inference caching, and multi-language dictionary synchronization.",
    roleFarmerTitle: "Farmer Portal Active",
    roleFarmerSub: "You are currently in Farmer mode. Use the tabs above to scan crops, diagnose livestock, ask the AI Farm Doctor, or check weather & soil health!",
    switchVet: "Switch to Vet Portal",
    switchOfficer: "Switch to Agri Officer Portal",
    switchAdmin: "Switch to Admin Portal",

    badgeCrops: "20+ Crops",
    badgeAnimals: "11+ Animals",
    badgeVoice: "Voice AI",
    badgeGIS: "Live GIS",

    offlineBannerText: "⚡ TensorFlow.js Edge Offline Mode Active. Running lightweight MobileNetV3 + YOLO client-side inference without internet connection.",
    switchCloudBtn: "Switch to Cloud Vision",
    footerAbout: "Enterprise AI Smart Agriculture & Livestock Intelligence Platform. Empowering sustainable, organic-first farming across rural and urban landscapes.",
    orgPriorityBadge: "🌱 100% Organic Priority",
    vetCertBadge: "🩺 Vet Certified AI",
    modListTitle: "Platform Modules",
    helpListTitle: "Emergency Helplines (India / Global)",
    accessListTitle: "Access Portals",
    accessListSub: "Switch user authorization to manage clinical cases or district subsidies:",
    cropStats: [
      { icon: 'fa-bugs', color: 'text-amber-500', title: 'Pest & Pathogen ID', desc: 'Detect aphids, fall armyworms, blight spores, spider mites & whiteflies.' },
      { icon: 'fa-leaf', color: 'text-emerald-500', title: 'Organic-First Rx', desc: 'Validated Neem formulations, Trichoderma drenching & Jeevamrutham recipes.' },
      { icon: 'fa-chart-area', color: 'text-blue-500', title: 'Grad-CAM Heatmaps', desc: 'Visual AI attention boxes highlight infected leaf zones for precise spraying.' }
    ],
    livestockStats: [
      { icon: 'fa-disease', title: 'Skin & Nodules', desc: 'Lumpy Skin Disease, Ringworm, Mange mites & dermatitis.' },
      { icon: 'fa-paw', title: 'Foot & Hoof Rot', desc: 'Contagious foot rot, FMD blisters & hoof lameness.' },
      { icon: 'fa-head-side-cough', title: 'Respiratory & Eyes', desc: 'Newcastle drooping, pink eye discharge & pneumonia signs.' },
      { icon: 'fa-leaf', title: 'Ayurvedic & Herbal Rx', desc: 'Turmeric-neem wound balms, aloe vera & herbal mineral diets.' }
    ],
    sampleTranslations: {
      'aphids-tomato': { crop: 'Tomato (Solanum lycopersicum)', pest: 'Green Peach Aphid (Myzus persicae)' },
      'spider-mites-bean': { crop: 'Common Bean (Phaseolus vulgaris)', pest: 'Two-Spotted Spider Mite (Tetranychus urticae)' },
      'armyworm-corn': { crop: 'Corn / Maize (Zea mays)', pest: 'Fall Armyworm Caterpillar (Spodoptera frugiperda)' },
      'whiteflies-cotton': { crop: 'Cotton (Gossypium hirsutum)', pest: 'Silverleaf Whitefly (Bemisia tabaci)' },
      'lumpy-skin-cow': { crop: 'Dairy Cattle / Cow (Bos taurus)', pest: 'Lumpy Skin Disease Virus (Capripoxvirus)' },
      'foot-rot-goat': { crop: 'Goat / Caprine (Capra hircus)', pest: 'Contagious Foot Rot (Dichelobacter nodosus)' },
      'newcastle-poultry': { crop: 'Poultry / Chicken (Gallus gallus domesticus)', pest: 'Newcastle Disease Virus (Paramyxovirus)' }
    },
    camModalTitleCrop: "Live Field Camera Feed",
    camModalDescCrop: "Aim phone camera at infected leaf or stem",
    camModalTitleVet: "Live Veterinary Diagnostic Camera",
    camModalDescVet: "Aim camera at skin lesions, hooves, or eyes",
    camModalSub: "AI Auto-Focus & Exposure adjustment active",
    camCancel: "Cancel",
    camCaptureCrop: "Capture Field Snapshot",
    camCaptureVet: "Capture Diagnostic Snapshot",
    errorScanTitle: "AI Scan Error",
    errorVetScanTitle: "Veterinary Scan Error"
  },
  hi: {
    appName: "एग्रो बैटमैन (AgroBATMAN)",
    appSubtitle: "स्मार्ट कृषि और पशुपालन एआई सुरक्षा मंच",
    navCrop: "फसल रोग एआय",
    navLivestock: "पशु स्वास्थ्य एआय",
    navDoctor: "एआय किसान डॉक्टर",
    navWeather: "मौसम व जोखिम",
    navSoil: "मिट्टी जांच",
    navIrrigation: "सिंचाई और उपज",
    navHotspots: "जीपीएस रोग मानचित्र",
    navAnalytics: "विश्लेषण (Analytics)",
    navPortal: "पोर्टल डैशबोर्ड",
    roleFarmer: "किसान",
    roleVet: "पशु चिकित्सक (Vet)",
    roleOfficer: "कृषि अधिकारी",
    roleAdmin: "एडमिन",
    offlineMode: "ऑफ़लाइन मोड (TF.js सक्रिय)",
    onlineMode: "ऑनलाइन (क्लाउड सिंक)",
    selectImage: "फोटो चुनें या अपलोड करें",
    analyzeButton: "एआय निदान शुरू करें",
    analyzingText: "गहन एआय स्कैनिंग और विश्लेषण जारी है...",
    organicFirstNote: "🌱 जैविक प्राथमिकता: हानिकारक रसायनों के बिना प्राकृतिक और आयुर्वेदिक उपचार।",
    severityLabel: "गंभीरता स्तर",
    confidenceLabel: "एआय विश्वास",
    symptomsTitle: "लक्षण और पहचान",
    causesTitle: "मुख्य कारण और फैलाव",
    organicTreatmentsTitle: "प्रमाणित जैविक एवं आयुर्वेदिक उपचार",
    preventionTitle: "भविष्य के सुरक्षा उपाय",
    recoveryTimelineTitle: "स्वस्थ होने की अनुमानित अवधि",
    downloadReport: "पीडीएफ रिपोर्ट डाउनलोड करें",
    printReport: "रिपोर्ट प्रिंट करें",
    voiceAssistant: "वॉइस असिस्टेंट",
    speakPrompt: "बोलकर सवाल पूछें",
    stopSpeaking: "आवाज बंद करें",
    weatherRiskTitle: "रोग जोखिम सूचकांक",
    bestSpraying: "दवा छिड़काव का उत्तम दिन",
    bestIrrigation: "सिंचाई का उत्तम दिन",
    soilScore: "मृदा स्वास्थ्य स्कोर",
    calcYield: "उपज और आय अनुमान",

    mod1Tag: "मॉड्यूल 1 • एआय फसल रोग एवं कीट पहचान",
    mod1Title: "फसल स्वास्थ्य का ",
    mod1Highlight: "स्कैन व निदान करें",
    mod1Desc: "पत्ते, तने या फल की तस्वीरें अपलोड करें। हमारा एआय विज़न इंजन कीट, जीवाणु और फफूंद जनित रोगों की पहचान कर जैविक और वनस्पति उपचार सुझाता है।",
    mod1SupportedLabel: "20+ समर्थित फसलें:",
    mod1DragDrop: "रोगग्रस्त पत्तों की स्पष्ट फोटो यहां ड्रैग और ड्रॉप करें, या फील्ड कैमरा / ड्रोन का उपयोग करें।",
    mod1Browse: "फाइल चुनें (Browse)",
    mod1LiveCam: "लाइव कैमरा स्कैन",
    mod1TestSamples: "या इन प्रमाणित भारतीय कृषि नमूनों का परीक्षण करें:",
    mod1AnalyzingSub: "ग्रैड-कैम विश्लेषण, रोग गंभीरता और जैविक उपचार तैयार किए जा रहे हैं...",
    cropsList: ["धान (Rice)", "गेहूं (Wheat)", "कपास (Cotton)", "मक्का (Maize)", "टमाटर (Tomato)", "आलू (Potato)", "मिर्च (Chilli)", "गन्ना (Sugarcane)", "केला (Banana)", "आम (Mango)", "पपीता (Papaya)", "अंगूर (Grapes)", "प्याज (Onion)", "बैंगन (Brinjal)", "सोयाबीन (Soybean)", "मूंगफली (Groundnut)", "मोटे अनाज (Millets)", "दलहन (Pulses)", "नारियल (Coconut)", "नींबू वर्ग (Citrus)"],

    mod2Tag: "मॉड्यूल 2 • एआय पशुधन रोग एवं पशु चिकित्सा निदान",
    mod2Title: "पालतू पशुओं के लिए ",
    mod2Highlight: "पशु चिकित्सा स्कैन",
    mod2Desc: "त्वचा के घाव, आंखों के पानी, खुरों की सूजन या मुंह के रोगों की फोटो अपलोड करें। हमारा एआय वायरस व बैक्टीरिया जनित रोगों की पहचान कर आयुर्वेदिक उपचार सुझाता है।",
    mod2SupportedLabel: "11+ समर्थित पशु:",
    mod2TestSamples: "या प्रमाणित पशु चिकित्सा क्लीनिकल नमूनों का परीक्षण करें:",
    mod2Analyzing: "पशु चिकित्सा एआय स्कैन जारी है...",
    mod2AnalyzingSub: "घाव की गंभीरता, वायरल लक्षण और आयुर्वेदिक उपचार तैयार किए जा रहे हैं...",
    animalsList: ["गाय (Cow)", "भैंस (Buffalo)", "बकरी (Goat)", "भेड़ (Sheep)", "घोड़ा (Horse)", "सूअर (Pig)", "कुत्ता (Dog)", "मुर्गी (Poultry)", "बतख (Duck)", "खरगोश (Rabbit)", "ऊंट (Camel)"],

    mod3Tag: "मॉड्यूल 3 • 24/7 वॉइस एवं चैट सहायक",
    mod3Title: "एआय किसान डॉक्टर व ",
    mod3Highlight: "कृषि सलाहकार",
    mod3Desc: "जैविक फसल सुरक्षा, आयुर्वेदिक पशु देखभाल, मृदा पोषण या सरकारी कृषि योजनाओं के बारे में कुछ भी पूछें।",
    mod3Placeholder: "फॉल आर्मीवर्म, गाय के खुरपका रोग, नीम छिड़काव या मौसम के बारे में पूछें...",
    mod3Send: "भेजें",
    mod3Clear: "चैट साफ करें",
    mod3QuickQ: "महत्वपूर्ण त्वरित प्रश्न:",
    mod3Q1: "माहू (Aphids) के लिए जैविक नीम का छिड़काव कैसे तैयार करें?",
    mod3Q2: "गाय के खुरपका रोग (FMD) का आयुर्वेदिक उपचार क्या है?",
    mod3Q3: "टमाटर के पीला पत्ता मरोड़ रोग को प्राकृतिक रूप से कैसे ठीक करें?",
    mod3Q4: "मिट्टी के स्वास्थ्य के लिए जीवामृत के क्या लाभ हैं?",

    mod4Tag: "मॉड्यूल 4 • कृषि-मौसम विज्ञान एवं रोग जोखिम अनुमान",
    mod4Title: "मौसम बुद्धिमत्ता व ",
    mod4Highlight: "जोखिम सूचकांक",
    mod4Desc: "रीयल-टाइम मौसम ट्रैकिंग। उच्च आर्द्रता (>80%) और गर्म तापमान फफूंद जनित रोगों और कीटों के प्रजनन का खतरा बढ़ाते हैं।",
    mod4LiveMetrics: "लाइव मौसम आंकड़े",
    mod4Temp: "तापमान",
    mod4Humidity: "आर्द्रता (Humidity)",
    mod4Wind: "हवा की गति",
    mod4Rain: "बारिश की संभावना",
    mod4RiskTitle: "रोग जोखिम स्तर",
    mod4RiskAlert: "फफूंद और झुलसा रोग (Blight) की उच्च चेतावनी",
    mod4RiskDesc: "अधिक आर्द्रता (>85%) और मध्यम तापमान लेट ब्लाइट और भभूदी रोग के लिए आदर्श हैं। शाम को सिंचाई से बचें और 48 घंटे के भीतर नीम या कॉपर फफूंदनाशक का छिड़काव करें।",
    mod4ForecastTitle: "7-दिवसीय कृषि-मौसम एवं छिड़काव सलाह",

    mod5Tag: "MODULE 5 • मृदा परीक्षण एवं पोषण सलाहकार",
    mod5Title: "मृदा एनपीके (NPK) व ",
    mod5Highlight: "सूक्ष्म पोषक तत्व केंद्र",
    mod5Desc: "मिट्टी जांच रिपोर्ट (pH, नाइट्रोजन, फास्फोरस, पोटाश) का विश्लेषण करें और अनुकूलित जैविक खाद व जीवामृत खुराक कार्यक्रम प्राप्त करें।",
    mod5ScoreTitle: "कुल मृदा गुणवत्ता स्कोर",
    mod5PhLabel: "pH स्तर (संतुलित / उत्तम)",
    mod5OrganicLabel: "जैविक कार्बन (Organic Matter)",
    mod5RecTitle: "जैविक खाद सिफारिशें एवं खुराक",

    mod6Tag: "मॉड्यूल 6 • स्मार्ट जल प्रबंधन एवं आय अनुमान",
    mod6Title: "स्मार्ट सिंचाई शेड्यूल व ",
    mod6Highlight: "उपज आय कैलकुलेटर",
    mod6Desc: "वाष्पीकरण गणना के आधार पर जल उपयोग को अनुकूलित करें और वर्तमान मंडी भावों के आधार पर फसल आय का अनुमान लगाएं।",
    mod6CalcBtn: "जल एवं आय की गणना करें",
    mod6EstYield: "अनुमानित कुल उपज",
    mod6EstRevenue: "अनुमानित बाजार आय",
    mod6WaterSaved: "ड्रिप/स्प्रिंकलर द्वारा बचत किया गया जल",

    mod7Tag: "मॉड्यूल 7 • लाइव जीपीएस (GIS) महामारी ट्रैकर",
    mod7Title: "लाइव जीपीएस महामारी व ",
    mod7Highlight: "कीट प्रकोप हॉटस्पॉट",
    mod7Desc: "विभिन्न जिलों में फॉल आर्मीवर्म, लंपी स्किन रोग और टिड्डी दल पर नज़र रखने वाला रीयल-टाइम निगरानी मानचित्र।",
    mod7ReportBtn: "🚨 स्थानीय प्रकोप दर्ज करें",
    mod7ActiveAlerts: "सक्रिय जिला प्रकोप सूचनाएं",

    mod8Tag: "मॉड्यूल 8 • प्लेटफॉर्म बुद्धिमत्ता एवं रोग आंकड़े",
    mod8Title: "क्षेत्रीय कृषि आंकड़े व ",
    mod8Highlight: "रोग रुझान",
    mod8Desc: "फसल और पशुधन क्षेत्रों में 14,000 से अधिक एआय स्कैन से प्राप्त आंकड़े और जैविक अपनाव की प्रगति।",
    mod8TotalScans: "कुल एआय स्कैन किए गए",
    mod8OrganicAdoption: "जैविक उपचार अपनाव",
    mod8ResolvedCases: "सफलतापूर्वक ठीक हुए मामले",
    mod8TopDiseases: "प्रमुख पहचाने गए फसल व पशु रोग",

    roleVetTitle: "पशुधन स्वास्थ्य एवं टीकाकरण नियंत्रण केंद्र",
    roleVetSub: "आपातकालीन पशु स्कैन की समीक्षा करें, खुरपका-मुंहपका (FMD) टीकाकरण शेड्यूल प्रबंधित करें और आयुर्वेदिक नुस्खों को सत्यापित करें।",
    roleOfficerTitle: "क्षेत्रीय रोग नियंत्रण एवं सब्सिडी पोर्टल",
    roleOfficerSub: "जिले भर में रोग चेतावनी प्रसारित करें, जैविक खेती के आंकड़ों पर नज़र रखें और FPO जैविक खाद सब्सिडी आवंटित करें।",
    roleAdminTitle: "प्लेटफॉर्म स्वास्थ्य एवं एआय टेलीमेट्री",
    roleAdminSub: "जेमिनी विज़न एआय लेटेंसी, TF.js ऑफलाइन कैशिंग और बहुभाषी शब्दकोश सिंक्रोनाइज़ेशन की निगरानी करें।",
    roleFarmerTitle: "किसान पोर्टल सक्रिय है",
    roleFarmerSub: "आप वर्तमान में किसान मोड में हैं। फसल जांच, पशु निदान, एआय डॉक्टर से बात या मौसम व मृदा स्वास्थ्य देखने के लिए ऊपर दिए गए टैब का उपयोग करें!",
    switchVet: "पशु चिकित्सा (Vet) पोर्टल पर जाएं",
    switchOfficer: "कृषि अधिकारी पोर्टल पर जाएं",
    switchAdmin: "एडमिन पोर्टल पर जाएं",

    badgeCrops: "20+ फसलें",
    badgeAnimals: "11+ पशु",
    badgeVoice: "वॉइस एआय",
    badgeGIS: "लाइव जीपीएस",

    offlineBannerText: "⚡ TF.js ऑफलाइन मोड सक्रिय। इंटरनेट कनेक्शन के बिना मोबाइलनेट + योलो (YOLO) क्लाइंट-साइड निदान जारी है।",
    switchCloudBtn: "क्लाउड विज़न पर जाएं",
    footerAbout: "एंटरप्राइज एआय स्मार्ट कृषि और पशुधन बुद्धिमत्ता मंच। ग्रामीण और शहरी क्षेत्रों में शाश्वत, 100% जैविक खेती को सशक्त बना रहा है।",
    orgPriorityBadge: "🌱 100% जैविक प्राथमिकता",
    vetCertBadge: "🩺 पशु चिकित्सक प्रमाणित एआय",
    modListTitle: "प्लेटफॉर्म मॉड्यूल्स",
    helpListTitle: "आपातकालीन हेल्पलाइन (भारत / वैश्विक)",
    accessListTitle: "एक्सेस पोर्टल",
    accessListSub: "क्लीनिकल केस या जिला सब्सिडी प्रबंधित करने के लिए उपयोगकर्ता अधिकार बदलें:",
    cropStats: [
      { icon: 'fa-bugs', color: 'text-amber-500', title: 'कीट एवं रोग पहचान', desc: 'माहू (एफिड्स), फॉल आर्मीवर्म, झुलसा रोग के बीजाणु, रेड स्पाइडर माइट और सफेद मक्खी की पहचान करें।' },
      { icon: 'fa-leaf', color: 'text-emerald-500', title: 'जैविक उपचार प्राथमिकता', desc: 'प्रमाणित नीम तेल फॉर्मूलेशन, ट्राइकोडर्मा ड्रेंचिंग और जीवामृत तैयार करने की विधियां।' },
      { icon: 'fa-chart-area', color: 'text-blue-500', title: 'Grad-CAM हीटमैप्स', desc: 'सटीक छिड़काव के लिए एआई विजुअल बॉक्स संक्रमित पत्तों के क्षेत्रों को उजागर करते हैं।' }
    ],
    livestockStats: [
      { icon: 'fa-disease', title: 'त्वचा रोग एवं गाठें', desc: 'लंपी स्किन डिजीज (LSD), दाद, खाज-खुजली के माइट्स और डर्मेटाइटिस।' },
      { icon: 'fa-paw', title: 'खुर पका व सड़न रोग', desc: 'संक्रामक खुर सड़न (Foot Rot), मुंहपका-खुरपका (FMD) छाले और लंगड़ापन।' },
      { icon: 'fa-head-side-cough', title: 'श्वसन व नेत्र रोग', desc: 'रानीखेत रोग के लक्षण, आंखों से पानी गिरना और निमोनिया के संकेत।' },
      { icon: 'fa-leaf', title: 'आयुर्वेदिक व हर्बल उपचार', desc: 'हल्दी-नीम घाव लेप, एलोवेरा और हर्बल खनिज लवण आहार।' }
    ],
    sampleTranslations: {
      'aphids-tomato': { crop: 'टमाटर (Solanum lycopersicum)', pest: 'हरा माहू / एफिड्स (Myzus persicae)' },
      'spider-mites-bean': { crop: 'सेम / राजमा (Phaseolus vulgaris)', pest: 'रेड स्पाइडर माइट / लाल मकड़ी (Tetranychus urticae)' },
      'armyworm-corn': { crop: 'मक्का (Zea mays)', pest: 'फॉल आर्मीवर्म इल्ली (Spodoptera frugiperda)' },
      'whiteflies-cotton': { crop: 'कपास (Gossypium hirsutum)', pest: 'सफेद मक्खी व काली फफूंद (Bemisia tabaci)' },
      'lumpy-skin-cow': { crop: 'गाय / दुधारू पशु (Bos taurus)', pest: 'लंपी स्किन रोग / गांठदार त्वचा रोग (Lumpy Skin Disease)' },
      'foot-rot-goat': { crop: 'बकरी (Capra hircus)', pest: 'संक्रामक खुर सड़न रोग (Contagious Foot Rot)' },
      'newcastle-poultry': { crop: 'पोल्ट्री / मुर्गीपालन (Broiler)', pest: 'रानीखेत रोग / न्यूकैसल डिजीज (Newcastle Disease)' }
    },
    camModalTitleCrop: "लाइव फील्ड कैमरा फीड",
    camModalDescCrop: "फोन का कैमरा संक्रमित पत्ते या तने पर केंद्रित करें",
    camModalTitleVet: "लाइव पशु निदान कैमरा",
    camModalDescVet: "कैमरा त्वचा के छालों, खुरों या आंखों पर केंद्रित करें",
    camModalSub: "एआई ऑटो-फोकस और एक्सपोजर समायोजन सक्रिय",
    camCancel: "रद्द करें",
    camCaptureCrop: "फील्ड स्नैपशॉट लें",
    camCaptureVet: "पशु निदान स्नैपशॉट लें",
    errorScanTitle: "एआई स्कैन त्रुटि",
    errorVetScanTitle: "पशु निदान त्रुटि"
  },
  te: {
    appName: "అగ్రో బ్యాట్‌మ్యాన్",
    appSubtitle: "స్మార్ట్ వ్యవసాయం మరియు పశుసంపద AI ప్లాట్‌ఫారమ్",
    navCrop: "పంట వ్యాధుల AI",
    navLivestock: "పశువుల AI",
    navDoctor: "AI ఫామ్ డాక్టర్",
    navWeather: "వాతావరణం & ముప్పు",
    navSoil: "నేల ఆరోగ్యం",
    navIrrigation: "సాగునీరు & దిగుబడి",
    navHotspots: "GPS వ్యాధి మ్యాప్",
    navAnalytics: "విశ్లేషణలు",
    navPortal: "డ్యాష్‌బోర్డ్",
    roleFarmer: "రైతు",
    roleVet: "పశువైద్యుడు",
    roleOfficer: "వ్యవసాయ అధికారి",
    roleAdmin: "అడ్మిన్",
    offlineMode: "ఆఫ్‌లైన్ మోడ్ (TF.js యాక్టివ్)",
    onlineMode: "ఆన్‌లైన్ & క్లౌడ్ సింక్",
    selectImage: "ఫోటోను ఎంచుకోండి",
    analyzeButton: "AI పరీక్ష ప్రారంభించండి",
    analyzingText: "డీప్ విజన్ స్కాన్ జరుగుతోంది...",
    organicFirstNote: "🌱 సేంద్రీయ ప్రాధాన్యత: పర్యావరణ హితమైన వేప నూనె, జీవామృతం వంటి చికిత్సలు.",
    severityLabel: "తీవ్రత స్థాయి",
    confidenceLabel: "AI కచ్చితత్వం",
    symptomsTitle: "కనిపిస్తున్న లక్షణాలు",
    causesTitle: "వ్యాధికి కారణాలు",
    organicTreatmentsTitle: "సేంద్రీయ & ఆయుర్వేద చికిత్సలు",
    preventionTitle: "నివారణ చర్యలు",
    recoveryTimelineTitle: "కోలుకునే సమయం",
    downloadReport: "PDF రిపోర్ట్ డౌన్‌లోడ్",
    printReport: "ప్రింట్ చేయండి",
    voiceAssistant: "వాయిస్ అసిస్టెంట్",
    speakPrompt: "మాట్లాడి ప్రశ్న అడగండి",
    stopSpeaking: "ఆడియో ఆపు",
    weatherRiskTitle: "వ్యాధి ముప్పు సూచిక",
    bestSpraying: "పిచికారీకి ఉత్తమ రోజు",
    bestIrrigation: "నీటిపారుదలకు ఉత్తమ రోజు",
    soilScore: "నేల ఆరోగ్య స్కోరు",
    calcYield: "దిగుబడి & ఆదాయ అంచనా",

    mod1Tag: "మాడ్యూల్ 1 • AI పంట వ్యాధులు మరియు తెగుళ్ల గుర్తింపు",
    mod1Title: "పంట ఆరోగ్యాన్ని ",
    mod1Highlight: "స్కాన్ & పరిశీలించండి",
    mod1Desc: "ఆకులు, కాండం లేదా పండ్ల ఫోటోలను అప్‌లోడ్ చేయండి. మా AI విజన్ ఇంజిన్ తెగుళ్లు, బాక్టీరియా మరియు ఫంగల్ వ్యాధులను గుర్తించి 100% సేంద్రీయ చికిత్సలను సూచిస్తుంది.",
    mod1SupportedLabel: "20+ మద్దతు ఉన్న పంటలు:",
    mod1DragDrop: "వ్యాధిగ్రస్త ఆకుల స్పష్టమైన ఫోటోలను ఇక్కడ డ్రాగ్ చేయండి, లేదా కెమెరా / డ్రోన్ ఉపయోగించండి.",
    mod1Browse: "ఫైల్ ఎంచుకోండి (Browse)",
    mod1LiveCam: "లైవ్ కెమెరా స్కాన్",
    mod1TestSamples: "లేదా ఈ ధృవీకరించబడిన వ్యవసాయ నమూనాలను పరిశీలించండి:",
    mod1AnalyzingSub: "గ్రాడ్-క్యామ్ విశ్లేషణ, వ్యాధి తీవ్రత మరియు సేంద్రీయ చికిత్సలు సిద్ధమవుతున్నాయి...",
    cropsList: ["వరి (Rice)", "గోధుమ (Wheat)", "పత్తి (Cotton)", "మొక్కజొన్న (Maize)", "టమాటో (Tomato)", "బంగాళదుంప (Potato)", "మిర్చి (Chilli)", "చెరకు (Sugarcane)", "అరటి (Banana)", "మామిడి (Mango)", "బొప్పాయి (Papaya)", "ద్రాక్ష (Grapes)", "ఉల్లిపాయ (Onion)", "వంకాయ (Brinjal)", "సోయాబీన్ (Soybean)", "వేరుశనగ (Groundnut)", "చిరుధాన్యాలు (Millets)", "పప్పుధాన్యాలు (Pulses)", "కొబ్బరి (Coconut)", "నిమ్మ వర్గం (Citrus)"],

    mod2Tag: "మాడ్యూల్ 2 • AI పశువుల వ్యాధులు మరియు పశువైద్య రోగనిర్ధారణ",
    mod2Title: "పశుసంపద కోసం ",
    mod2Highlight: "పశువైద్య స్కాన్",
    mod2Desc: "చర్మపు గాయాలు, కంటి నుండి నీరు కారడం, గిట్టల వాపు లేదా నోటి వ్యాధుల ఫోటోలను అప్‌లోడ్ చేయండి. మా AI వైరల్/బాక్టీరియా వ్యాధులను గుర్తించి ఆయుర్వేద చికిత్సలను సూచిస్తుంది.",
    mod2SupportedLabel: "11+ మద్దతు ఉన్న జంతువులు:",
    mod2TestSamples: "లేదా ధృవీకరించబడిన పశువైద్య క్లినికల్ నమూనాలను పరిశీలించండి:",
    mod2Analyzing: "పశువైద్య AI స్కాన్ జరుగుతోంది...",
    mod2AnalyzingSub: "గాయాల తీవ్రత, వైరల్ లక్షణాలు మరియు ఆయుర్వేద చికిత్సలు సిద్ధమవుతున్నాయి...",
    animalsList: ["ఆవు (Cow)", "గేదె (Buffalo)", "మేక (Goat)", "గొర్రె (Sheep)", "గుర్రం (Horse)", "పంది (Pig)", "కుక్క (Dog)", "కోడి (Poultry)", "బాతు (Duck)", "కుందేలు (Rabbit)", "ఒంటె (Camel)"],

    mod3Tag: "మాడ్యూల్ 3 • 24/7 వాయిస్ & చాట్ అసిస్టెంట్",
    mod3Title: "AI ఫామ్ డాక్టర్ & ",
    mod3Highlight: "వ్యవసాయ సలహాదారు",
    mod3Desc: "సేంద్రీయ పంట రక్షణ, ఆయుర్వేద పశువుల సంరక్షణ, నేల పోషణ లేదా ప్రభుత్వ వ్యవసాయ పథకాల గురించి ఏదైనా అడగండి.",
    mod3Placeholder: "కత్తెర పురుగు, గిట్టల వ్యాధి, వేప పిచికారీ లేదా వాతావరణం గురించి అడగండి...",
    mod3Send: "పంపు",
    mod3Clear: "చాట్ క్లియర్ చేయి",
    mod3QuickQ: "ముఖ్యమైన శీఘ్ర ప్రశ్నలు:",
    mod3Q1: "పేనుబంక (Aphids) నివారణకు సేంద్రీయ వేప నూనె ద్రావణం ఎలా తయారు చేయాలి?",
    mod3Q2: "ఆవుల గిట్టల వ్యాధి (FMD) కి ఆయుర్వేద చికిత్స ఏమిటి?",
    mod3Q3: "టమాటో ఆకు ముడుత వ్యాధిని సహజంగా ఎలా నయం చేయాలి?",
    mod3Q4: "నేల ఆరోగ్యానికి జీవామృతం వల్ల కలిగే ప్రయోజనాలు ఏమిటి?",

    mod4Tag: "మాడ్యూల్ 4 • వ్యవసాయ వాతావరణం & వ్యాధి ముప్పు అంచనా",
    mod4Title: "వాతావరణ సమాచారం & ",
    mod4Highlight: "ముప్పు సూచిక",
    mod4Desc: "రియల్-టైమ్ వాతావరణ ట్రాకింగ్. అధిక తేమ (>80%) మరియు వెచ్చని ఉష్ణోగ్రతలు ఫంగల్ వ్యాధులు మరియు పురుగుల వ్యాప్తికి కారణమవుతాయి.",
    mod4LiveMetrics: "లైవ్ వాతావరణ గణాంకాలు",
    mod4Temp: "ఉష్ణోగ్రత",
    mod4Humidity: "తేమ (Humidity)",
    mod4Wind: "గాలి వేగం",
    mod4Rain: "వర్షపాత అవకాశం",
    mod4RiskTitle: "వ్యాధి ముప్పు స్థాయి",
    mod4RiskAlert: "ఫంగల్ మరియు బ్లైట్ వ్యాధి అధిక ముప్పు హెచ్చరిక",
    mod4RiskDesc: "అధిక తేమ (>85%) మరియు మోస్తరు ఉష్ణోగ్రతలు లేట్ బ్లైట్ మరియు బూడిద తెగులుకు అనుకూలం. సాయంత్రం సాగునీరు నిలిపివేసి 48 గంటల్లో వేప లేదా కాపర్ పిచికారీ చేయండి.",
    mod4ForecastTitle: "7-రోజుల వ్యవసాయ-వాతావరణం & పిచికారీ సలహా",

    mod5Tag: "మాడ్యూల్ 5 • నేల పరీక్ష & పోషణ సలహాదారు",
    mod5Title: "నేల NPK & ",
    mod5Highlight: "సూక్ష్మ పోషకాల కేంద్రం",
    mod5Desc: "నేల పరీక్ష నివేదికలను (pH, నత్రజని, భాస్వరం, పొటాషియం) విశ్లేషించి అనుకూలీకరించిన సేంద్రీయ ఎరువులు మరియు జీవామృత మోతాదులను పొందండి.",
    mod5ScoreTitle: "మొత్తం నేల నాణ్యత స్కోరు",
    mod5PhLabel: "pH స్థాయి (సమతుల్య / ఉత్తమ)",
    mod5OrganicLabel: "సేంద్రీయ కార్బన్ (Organic Matter)",
    mod5RecTitle: "సేంద్రీయ ఎరువుల సిఫార్సులు & మోతాదు",

    mod6Tag: "మాడ్యూల్ 6 • స్మార్ట్ నీటి నిర్వహణ & ఆదాయ అంచనా",
    mod6Title: "స్మార్ట్ సాగునీటి షెడ్యూల్ & ",
    mod6Highlight: "దిగుబడి ఆదాయ కాలిక్యులేటర్",
    mod6Desc: "బాష్పీభవన లెక్కల ఆధారంగా నీటి వాడకాన్ని ఆప్టిమైజ్ చేయండి మరియు ప్రస్తుత మార్కెట్ ధరల ఆధారంగా పంట ఆదాయాన్ని అంచనా వేయండి.",
    mod6CalcBtn: "నీరు మరియు ఆదాయాన్ని లెక్కించండి",
    mod6EstYield: "అంచనా వేసిన మొత్తం దిగుబడి",
    mod6EstRevenue: "అంచనా వేసిన మార్కెట్ ఆదాయం",
    mod6WaterSaved: "డ్రిప్/స్ప్రింక్లర్ ద్వారా ఆదా అయిన నీరు",

    mod7Tag: "మాడ్యూల్ 7 • లైవ్ GPS (GIS) మహమ్మారి ట్రాకర్",
    mod7Title: "లైవ్ GPS మహమ్మారి & ",
    mod7Highlight: "తెగుళ్ల వ్యాప్తి హాట్‌స్పాట్‌లు",
    mod7Desc: "వివిధ జిల్లాల్లో కత్తెర పురుగు, లంపీ స్కిన్ వ్యాధి మరియు మిడతల దండు వ్యాప్తిని గమనించే రియల్-టైమ్ నిఘా మ్యాప్.",
    mod7ReportBtn: "🚨 స్థానిక వ్యాప్తిని నివేదించండి",
    mod7ActiveAlerts: "యాక్టివ్ జిల్లా వ్యాప్తి సమాచారం",

    mod8Tag: "మాడ్యూల్ 8 • ప్లాట్‌ఫారమ్ సమాచారం & వ్యాధి గణాంకాలు",
    mod8Title: "ప్రాంతీయ వ్యవసాయ గణాంకాలు & ",
    mod8Highlight: "వ్యాధుల పోకడలు",
    mod8Desc: "పంట మరియు పశువుల విభాగాలలో 14,000 కు పైగా AI స్కాన్‌ల నుండి సేకరించిన సమాచారం మరియు సేంద్రీయ పురోగతి.",
    mod8TotalScans: "మొత్తం నిర్వహించిన AI స్కాన్‌లు",
    mod8OrganicAdoption: "సేంద్రీయ పద్ధతుల ఆదరణ",
    mod8ResolvedCases: "విజయవంతంగా నయమైన కేసులు",
    mod8TopDiseases: "ఎక్కువగా గుర్తించిన పంట & పశువుల వ్యాధులు",

    roleVetTitle: "పశువుల ఆరోగ్యం & టీకాల కమాండ్ సెంటర్",
    roleVetSub: "అత్యవసర పశువుల స్కాన్‌లను పరిశీలించండి, FMD టీకాల షెడ్యూల్‌లను నిర్వహించండి మరియు ఆయుర్వేద ప్రిస్క్రిప్షన్లను ధృవీకరించండి.",
    roleOfficerTitle: "ప్రాంతీయ వ్యాధి నియంత్రణ & సబ్సిడీ పోర్టల్",
    roleOfficerSub: "జిల్లా వ్యాప్తంగా వ్యాధి హెచ్చరికలను ప్రసారం చేయండి, సేంద్రీయ సాగు గణాంకాలను ట్రాక్ చేయండి మరియు FPO సేంద్రీయ ఎరువుల సబ్సిడీలను కేటాయించండి.",
    roleAdminTitle: "ప్లాట్‌ఫారమ్ ఆరోగ్యం & AI టెలిమెట్రీ",
    roleAdminSub: "జెమిని విజన్ AI లేటెన్సీ, TF.js ఆఫ్‌లైన్ కాషింగ్ మరియు బహుభాషా నిఘంటువు సింక్రొనైజేషన్‌ను పర్యవేక్షించండి.",
    roleFarmerTitle: "రైతు పోర్టల్ యాక్టివ్‌గా ఉంది",
    roleFarmerSub: "మీరు ప్రస్తుతం రైతు మోడ్‌లో ఉన్నారు. పంట పరిశీలన, పశువుల రోగనిర్ధారణ, AI డాక్టర్‌తో మాట్లాడటానికి లేదా వాతావరణం మరియు నేల ఆరోగ్యాన్ని చూడటానికి పై ట్యాబ్‌లను ఉపయోగించండి!",
    switchVet: "పశువైద్య (Vet) పోర్టల్‌కు మారండి",
    switchOfficer: "వ్యవసాయ అధికారి పోర్టల్‌కు మారండి",
    switchAdmin: "అడ్మిన్ పోర్టల్‌కు మారండి",

    badgeCrops: "20+ పంటలు",
    badgeAnimals: "11+ జంతువులు",
    badgeVoice: "వాయిస్ AI",
    badgeGIS: "లైవ్ GPS",

    offlineBannerText: "⚡ TF.js ఆఫ్‌లైన్ మోడ్ యాక్టివ్. ఇంటర్నెట్ కనెక్షన్ లేకుండా మొబైల్‌నెట్ + యోలో (YOLO) క్లయింట్-సైడ్ రోగనిర్ధారణ జరుగుతోంది.",
    switchCloudBtn: "క్లౌడ్ విజన్‌కు మారండి",
    footerAbout: "ఎంటర్‌ప్రైజ్ AI స్మార్ట్ వ్యవసాయం మరియు పశుసంపద ప్లాట్‌ఫారమ్. గ్రామీణ మరియు పట్టణ ప్రాంతాల్లో శాశ్వతమైన, 100% సేంద్రీయ సాగును ప్రోత్సహిస్తోంది.",
    orgPriorityBadge: "🌱 100% సేంద్రీయ ప్రాధాన్యత",
    vetCertBadge: "🩺 పశువైద్య ధృవీకృత AI",
    modListTitle: "ప్లాట్‌ఫారమ్ మాడ్యూల్స్",
    helpListTitle: "అత్యవసర హెల్ప్‌లైన్లు (భారత్ / ప్రపంచవ్యాప్తం)",
    accessListTitle: "యాక్సెస్ పోర్టల్స్",
    accessListSub: "క్లినికల్ కేసులు లేదా జిల్లా సబ్సిడీలను నిర్వహించడానికి వినియోగదారు అధికారాలను మార్చండి:",
    cropStats: [
      { icon: 'fa-bugs', color: 'text-amber-500', title: 'పురుగులు & తెగుళ్ల గుర్తింపు', desc: 'పేనుబంక, కత్తెరపురుగు, ఆకుమచ్చ తెగులు, ఎర్ర నల్లి & తెల్లదోమలను గుర్తించండి.' },
      { icon: 'fa-leaf', color: 'text-emerald-500', title: 'సేంద్రీయ వైద్యం (Organic-First Rx)', desc: 'ప్రమాణీకరించిన వేప నూనె ద్రావణాలు, ట్రైకోడెర్మా ద్రావణం & జీవామృతం తయారీ పద్ధతులు.' },
      { icon: 'fa-chart-area', color: 'text-blue-500', title: 'Grad-CAM హీట్‌మ్యాప్స్', desc: 'కచ్చితమైన పిచికారీ కొరకు వ్యాధి సోకిన ఆకు ప్రాంతాలను AI బాక్సుల ద్వారా చూపిస్తుంది.' }
    ],
    livestockStats: [
      { icon: 'fa-disease', title: 'చర్మ వ్యాధులు & బొడిపెల వ్యాధి', desc: 'లంపీల స్కిన్ డిసీజ్ (LSD), తామర, గజ్జి పురుగులు & చర్మ వ్యాధులు.' },
      { icon: 'fa-paw', title: 'గిట్టల కుళ్లు వ్యాధి (Foot Rot)', desc: 'అంటు గిట్టల కుళ్లు, గాలికుంటు (FMD) పొండుగులు & గిట్టల నొప్పి.' },
      { icon: 'fa-head-side-cough', title: 'శ్వాసకోశ & కంటి వ్యాధులు', desc: 'కొక్కెర వ్యాధి లక్షణాలు, కంటి నుండి నీరు కారడం & న్యుమోనియా లక్షణాలు.' },
      { icon: 'fa-leaf', title: 'ఆయుర్వేద & మూలికా వైద్యం', desc: 'పసుపు-వేప గాయాల లేపనం, కలబంద & మూలికా ఖనిజ లవణాల ఆహారం.' }
    ],
    sampleTranslations: {
      'aphids-tomato': { crop: 'టొమాటో (Solanum lycopersicum)', pest: 'ఆకుపచ్చ పేనుబంక (Myzus persicae)' },
      'spider-mites-bean': { crop: 'బీన్స్ (Phaseolus vulgaris)', pest: 'రెండు చుక్కల ఎర్ర నల్లి (Tetranychus urticae)' },
      'armyworm-corn': { crop: 'మొక్కజొన్న (Zea mays)', pest: 'కత్తెరపురుగు (Spodoptera frugiperda)' },
      'whiteflies-cotton': { crop: 'ప్రత్తి (Gossypium hirsutum)', pest: 'తెల్లదోమ & మసి తెగులు (Bemisia tabaci)' },
      'lumpy-skin-cow': { crop: 'ఆవు / పాడి పశువులు (Bos taurus)', pest: 'లంపీల స్కిన్ డిసీజ్ (Lumpy Skin Disease)' },
      'foot-rot-goat': { crop: 'మేక (Capra hircus)', pest: 'అంటు గిట్టల కుళ్లు వ్యాధి (Contagious Foot Rot)' },
      'newcastle-poultry': { crop: 'కోళ్లు / పౌల్ట్రీ (Broiler / Layer)', pest: 'కొక్కెర వ్యాధి / రానిఖేత్ వ్యాధి (Newcastle Disease)' }
    },
    camModalTitleCrop: "లైవ్ ఫీల్డ్ కెమెరా ఫీడ్",
    camModalDescCrop: "వ్యాధి సోకిన ఆకు లేదా కాండంపై ఫోన్ కెమెరాను ఉంచండి",
    camModalTitleVet: "లైవ్ పశు వైద్య కెమెరా",
    camModalDescVet: "చర్మ వ్యాధులు, గిట్టలు లేదా కళ్ళపై కెమెరాను ఉంచండి",
    camModalSub: "AI ఆటో-ఫోకస్ మరియు ఎక్స్‌పోజర్ సర్దుబాటు యాక్టివ్",
    camCancel: "రద్దు చేయండి",
    camCaptureCrop: "ఫీల్డ్ ఫోటో తీయండి",
    camCaptureVet: "పశు వ్యాధి ఫోటో తీయండి",
    errorScanTitle: "AI స్కాన్ లోపం",
    errorVetScanTitle: "పశు వైద్య స్కాన్ లోపం"
  },
  ta: {
    appName: "அக்ரோ பேட்மேன்",
    appSubtitle: "ஸ்மார்ட் விவசாயம் மற்றும் கால்நடை AI தளம்",
    navCrop: "பயிர் நோய் AI",
    navLivestock: "கால்நடை AI",
    navDoctor: "AI பண்ணை மருத்துவர்",
    navWeather: "வானிலை & ஆபத்து",
    navSoil: "மண் வளம்",
    navIrrigation: "பாசனம் & மகசூல்",
    navHotspots: "GPS நோய் வரைபடம்",
    navAnalytics: "பகுப்பாய்வு",
    navPortal: "டேஷ்போர்டு",
    roleFarmer: "விவசாயி",
    roleVet: "கால்நடை மருத்துவர்",
    roleOfficer: "வேளாண் அதிகாரி",
    roleAdmin: "நிர்வாகி",
    offlineMode: "ஆஃப்லைன் பயன்முறை (TF.js)",
    onlineMode: "ஆன்லைன் (கிளவுட் ஒத்திசைவு)",
    selectImage: "புகைப்படத்தைத் தேர்ந்தெடுக்கவும்",
    analyzeButton: "AI பரிசோதனையைத் தொடங்கு",
    analyzingText: "ஆழ்ந்த AI ஸ்கேனிங் நடைபெறுகிறது...",
    organicFirstNote: "🌱 இயற்கை முறைக்கு முன்னுரிமை: ரசாயனங்கள் அற்ற மூலிகை மற்றும் வேப்ப எண்ணெய் தீர்வுகள்.",
    severityLabel: "பாதிப்பின் தீவிரம்",
    confidenceLabel: "AI துல்லியம்",
    symptomsTitle: "அறிகுறிகள்",
    causesTitle: "நோய்க்கான காரணங்கள்",
    organicTreatmentsTitle: "இயற்கை & மூலிகை சிகிச்சைகள்",
    preventionTitle: "வருமுன் காக்கும் முறைகள்",
    recoveryTimelineTitle: "குணமடையும் காலம்",
    downloadReport: "PDF அறிக்கை பதிவிறக்கு",
    printReport: "அச்சிடு",
    voiceAssistant: "குரல் உதவி",
    speakPrompt: "பேசி கேள்வி கேளுங்கள்",
    stopSpeaking: "ஒலியை நிறுத்து",
    weatherRiskTitle: "நோய் அபாய குறியீடு",
    bestSpraying: "மருந்து தெளிக்க சிறந்த நாள்",
    bestIrrigation: "நீர் பாய்ச்ச சிறந்த நாள்",
    soilScore: "மண் வள மதிப்பெண்",
    calcYield: "மகசூல் & வருமானம்",

    mod1Tag: "தொகுதி 1 • AI பயிர் நோய்கள் மற்றும் பூச்சி கண்டறிதல்",
    mod1Title: "பயிர் ஆரோக்கியத்தை ",
    mod1Highlight: "ஸ்கேன் & கண்டறியவும்",
    mod1Desc: "இலைகள், தண்டு அல்லது பழங்களின் புகைப்படங்களைப் பதிவேற்றவும். எங்கள் AI எஞ்சின் பூச்சிகள், பாக்டீரியா மற்றும் பூஞ்சை நோய்களைக் கண்டறிந்து 100% இயற்கை முறையிலான தீர்வுகளைப் பரிந்துரைக்கிறது.",
    mod1SupportedLabel: "20+ ஆதரிக்கப்படும் பயிர்கள்:",
    mod1DragDrop: "பாதிக்கப்பட்ட இலைகளின் தெளிவான புகைப்படங்களை இங்கே இழுத்துப் போடவும், அல்லது கேமரா / ட்ரோன் பயன்படுத்தவும்.",
    mod1Browse: "கோப்பைத் தேர்ந்தெடு (Browse)",
    mod1LiveCam: "நேரலை கேமரா ஸ்கேன்",
    mod1TestSamples: "அல்லது இந்த சரிபார்க்கப்பட்ட விவசாய மாதிரிகளைச் சோதிக்கவும்:",
    mod1AnalyzingSub: "கிரேட்-கேம் பகுப்பாய்வு, நோயின் தீவிரம் மற்றும் இயற்கை தீர்வுகள் தயார் செய்யப்படுகின்றன...",
    cropsList: ["நெல் (Rice)", "கோதுமை (Wheat)", "பருத்தி (Cotton)", "மக்காச்சோளம் (Maize)", "தக்காளி (Tomato)", "உருளைக்கிழங்கு (Potato)", "மிளகாய் (Chilli)", "கரும்பு (Sugarcane)", "வாழை (Banana)", "மாம்பழம் (Mango)", "பப்பாளி (Papaya)", "திராட்சை (Grapes)", "வெங்காயம் (Onion)", "கத்தரி (Brinjal)", "சோயாபீன் (Soybean)", "வேர்க்கடலை (Groundnut)", "சிறுதானியங்கள் (Millets)", "பருப்பு வகைகள் (Pulses)", "தேங்காய் (Coconut)", "எலுமிச்சை வகை (Citrus)"],

    mod2Tag: "தொகுதி 2 • AI கால்நடை நோய்கள் மற்றும் கால்நடை மருத்துவக் கண்டறிதல்",
    mod2Title: "பண்ணை விலங்குகளுக்கான ",
    mod2Highlight: "கால்நடை ஸ்கேன்",
    mod2Desc: "தோல் புண்கள், கண் கசிவு, குளம்பு வீக்கம் அல்லது வாய் நோய்களின் புகைப்படங்களைப் பதிவேற்றவும். எங்கள் AI வைரஸ்/பாக்டீரியா நோய்களைக் கண்டறிந்து ஆயுர்வேத சிகிச்சைகளைப் பரிந்துரைக்கிறது.",
    mod2SupportedLabel: "11+ ஆதரிக்கப்படும் விலங்கினங்கள்:",
    mod2TestSamples: "அல்லது சரிபார்க்கப்பட்ட கால்நடை மருத்துவ மாதிரிகளைச் சோதிக்கவும்:",
    mod2Analyzing: "கால்நடை AI ஸ்கேன் நடைபெறுகிறது...",
    mod2AnalyzingSub: "புண்ணின் தீவிரம், வைரஸ் அறிகுறிகள் மற்றும் ஆயுர்வேத சிகிச்சைகள் தயார் செய்யப்படுகின்றன...",
    animalsList: ["பசு (Cow)", "எருமை (Buffalo)", "ஆடு (Goat)", "செம்மறியாடு (Sheep)", "குதிரை (Horse)", "பன்றி (Pig)", "நாய் (Dog)", "கோழி (Poultry)", "வாத்து (Duck)", "முயல் (Rabbit)", "ஒட்டகம் (Camel)"],

    mod3Tag: "தொகுதி 3 • 24/7 குரல் & அரட்டை உதவி",
    mod3Title: "AI பண்ணை மருத்துவர் & ",
    mod3Highlight: "வேளாண் ஆலோசகர்",
    mod3Desc: "இயற்கை பயிர் பாதுகாப்பு, ஆயுர்வேத கால்நடை பராமரிப்பு, மண் வளம் அல்லது அரசு வேளாண் திட்டங்கள் பற்றி எதையும் கேளுங்கள்.",
    mod3Placeholder: "படைப்புழு, குளம்பு நோய், வேப்ப எண்ணெய் தெளிப்பு அல்லது வானிலை பற்றி கேளுங்கள்...",
    mod3Send: "அனுப்பு",
    mod3Clear: "அரட்டையை அழி",
    mod3QuickQ: "முக்கியமான விரைவு கேள்விகள்:",
    mod3Q1: "அசுவினி (Aphids) பூச்சிகளுக்கு இயற்கை வேப்ப எண்ணெய் கரைசல் எப்படி தயாரிப்பது?",
    mod3Q2: "பசுவின் குளம்பு நோய்க்கு (FMD) ஆயுர்வேத சிகிச்சை என்ன?",
    mod3Q3: "தக்காளி இலை சுருட்டல் நோயை இயற்கையாக எப்படி குணப்படுத்துவது?",
    mod3Q4: "மண் வளத்திற்கு ஜீவாமிர்தம் பயன்படுத்துவதன் நன்மைகள் என்ன?",

    mod4Tag: "தொகுதி 4 • வேளாண்-வானிலை & நோய் அபாய முன்னறிவிப்பு",
    mod4Title: "வானிலை நுண்ணறிவு & ",
    mod4Highlight: "அபாயக் குறியீடு",
    mod4Desc: "நிகழ்நேர வானிலை கண்காணிப்பு. அதிக ஈரப்பதம் (>80%) மற்றும் மிதமான வெப்பநிலை பூஞ்சை நோய்கள் மற்றும் பூச்சிகளின் பெருக்கத்தை அதிகப்படுத்துகிறது.",
    mod4LiveMetrics: "நேரலை வானிலை விவரங்கள்",
    mod4Temp: "வெப்பநிலை",
    mod4Humidity: "ஈரப்பதம் (Humidity)",
    mod4Wind: "காற்றின் வேகம்",
    mod4Rain: "மழை வாய்ப்பு",
    mod4RiskTitle: "நோய் அபாய நிலை",
    mod4RiskAlert: "பூஞ்சை மற்றும் கருகல் நோய் (Blight) அதிக அபாய எச்சரிக்கை",
    mod4RiskDesc: "அதிக ஈரப்பதம் (>85%) மற்றும் மிதமான வெப்பநிலை லேட் பிளைட் மற்றும் மாவுப் பூஞ்சைக்கு உகந்தது. மாலை நேர பாசனத்தைத் தவிர்த்து 48 மணி நேரத்திற்குள் வேப்ப எண்ணெய் தெளிக்கவும்.",
    mod4ForecastTitle: "7-நாள் வேளாண்-வானிலை & தெளிப்பு ஆலோசனை",

    mod5Tag: "தொகுதி 5 • மண் பரிசோதனை & ஊட்டச்சத்து ஆலோசகர்",
    mod5Title: "மண் NPK & ",
    mod5Highlight: "நுண்ணூட்டச் சத்து மையம்",
    mod5Desc: "மண் பரிசோதனை அறிக்கைகளை (pH, நைட்ரஜன், பாஸ்பரஸ், பொட்டாசியம்) பகுப்பாய்வு செய்து தனிப்பயனாக்கப்பட்ட இயற்கை உரம் மற்றும் ஜீவாமிர்த அளவுகளைப் பெறுங்கள்.",
    mod5ScoreTitle: "மொத்த மண் தர மதிப்பெண்",
    mod5PhLabel: "pH அளவு (சமநிலை / சிறந்தது)",
    mod5OrganicLabel: "கரிமச் சத்து (Organic Matter)",
    mod5RecTitle: "இயற்கை உரம் பரிந்துரைகள் & அளவு",

    mod6Tag: "தொகுதி 6 • ஸ்மார்ட் நீர் மேலாண்மை & வருவாய் கணிப்பு",
    mod6Title: "ஸ்மார்ட் பாசன அட்டவணை & ",
    mod6Highlight: "மகசூல் வருவாய் கால்குலேட்டர்",
    mod6Desc: "ஆவியாதல் கணக்கீடுகளின் அடிப்படையில் நீர் பயன்பாட்டை மேம்படுத்தி தற்போதைய சந்தை விலைகளின் அடிப்படையில் பயிர் வருவாயைக் கணிக்கவும்.",
    mod6CalcBtn: "நீர் மற்றும் வருவாயைக் கணக்கிடு",
    mod6EstYield: "மதிப்பிடப்பட்ட மொத்த மகசூல்",
    mod6EstRevenue: "மதிப்பிடப்பட்ட சந்தை வருவாய்",
    mod6WaterSaved: "சொட்டுநீர்/தெளிப்பு நீர் மூலம் சேமிக்கப்பட்ட நீர்",

    mod7Tag: "தொகுதி 7 • நேரலை GPS (GIS) நோய்த்தொற்று கண்காணிப்பு",
    mod7Title: "நேரலை GPS நோய்த்தொற்று & ",
    mod7Highlight: "பூச்சி பாதிப்பு பகுதிகள்",
    mod7Desc: "பல்வேறு மாவட்டங்களில் படைப்புழு, லம்பி தோல் நோய் மற்றும் வெட்டுக்கிளி கூட்டங்களைக் கண்காணிக்கும் நிகழ்நேர வரைபடம்.",
    mod7ReportBtn: "🚨 உள்ளூர் பாதிப்பைத் தெரிவி",
    mod7ActiveAlerts: "செயலில் உள்ள மாவட்ட எச்சரிக்கைகள்",

    mod8Tag: "தொகுதி 8 • தள நுண்ணறிவு & நோய் புள்ளிவிவரங்கள்",
    mod8Title: "மண்டல வேளாண் புள்ளிவிவரங்கள் & ",
    mod8Highlight: "நோய் போக்குகள்",
    mod8Desc: "பயிர் மற்றும் கால்நடை துறைகளில் 14,000 க்கும் மேற்பட்ட AI ஸ்கேன்களிலிருந்து திரட்டப்பட்ட தகவல்கள் மற்றும் இயற்கை முறையின் முன்னேற்றம்.",
    mod8TotalScans: "மொத்தம் நடத்தப்பட்ட AI ஸ்கேன்கள்",
    mod8OrganicAdoption: "இயற்கை முறைகளின் பயன்பாடு",
    mod8ResolvedCases: "வெற்றிகரமாக குணமடைந்த வழக்குகள்",
    mod8TopDiseases: "அதிகம் கண்டறியப்பட்ட பயிர் & கால்நடை நோய்கள்",

    roleVetTitle: "கால்நடை சுகாதாரம் & தடுப்பூசி கட்டுப்பாட்டு மையம்",
    roleVetSub: "அவசர கால்நடை ஸ்கேன்களை மதிப்பாய்வு செய்யவும், FMD தடுப்பூசி அட்டவணைகளை நிர்வகிக்கவும் மற்றும் ஆயுர்வேத பரிந்துரைகளை சரிபார்க்கவும்.",
    roleOfficerTitle: "மண்டல நோய் கட்டுப்பாடு & மானிய போர்டல்",
    roleOfficerSub: "மாவட்டம் முழுவதும் நோய் எச்சரிக்கைகளை ஒளிபரப்பவும், இயற்கை விவசாய புள்ளிவிவரங்களைக் கண்காணிக்கவும் மற்றும் FPO இயற்கை உர மானியங்களை ஒதுக்கவும்.",
    roleAdminTitle: "தளத்தின் நிலை & AI டெலிமெட்ரி",
    roleAdminSub: "ஜெமினி விஷன் AI தாமதம், TF.js ஆஃப்லைன் தேக்ககம் மற்றும் பன்மொழி அகராதி ஒத்திசைவைக் கண்காணிக்கவும்.",
    roleFarmerTitle: "விவசாயி போர்டல் செயலில் உள்ளது",
    roleFarmerSub: "நீங்கள் தற்போது விவசாயி பயன்முறையில் உள்ளீர்கள். பயிர் பரிசோதனை, கால்நடை கண்டறிதல், AI மருத்துவரிடம் பேச அல்லது வானிலை மற்றும் மண் வளத்தைப் பார்க்க மேலே உள்ள தாவல்களைப் பயன்படுத்தவும்!",
    switchVet: "கால்நடை (Vet) போர்டலுக்கு மாறு",
    switchOfficer: "வேளாண் அதிகாரி போர்டலுக்கு மாறு",
    switchAdmin: "நிர்வாகி போர்டலுக்கு மாறு",

    badgeCrops: "20+ பயிர்கள்",
    badgeAnimals: "11+ விலங்குகள்",
    badgeVoice: "குரல் AI",
    badgeGIS: "நேரலை GPS",

    offlineBannerText: "⚡ TF.js ஆஃப்லைன் பயன்முறை செயலில் உள்ளது. இணைய இணைப்பு இல்லாமல் மொபைல்நெட் + யோலோ (YOLO) பரிசோதனை நடைபெறுகிறது.",
    switchCloudBtn: "கிளவுட் விஷனுக்கு மாறு",
    footerAbout: "எண்டர்பிரைஸ் AI ஸ்மார்ட் விவசாயம் மற்றும் கால்நடை தளம். கிராமப்புற மற்றும் நகர்ப்புறங்களில் நிலையான, 100% இயற்கை விவசாயத்தை மேம்படுத்துகிறது.",
    orgPriorityBadge: "🌱 100% இயற்கை முன்னுரிமை",
    vetCertBadge: "🩺 கால்நடை மருத்துவர் சான்றளித்த AI",
    modListTitle: "தளத்தின் தொகுதிகள்",
    helpListTitle: "அவசர உதவி எண்கள் (இந்தியா / உலகம்)",
    accessListTitle: "அணுகல் போர்ட்டல்கள்",
    accessListSub: "மருத்துவ வழக்குகள் அல்லது மாவட்ட மானியங்களை நிர்வகிக்க பயனர் உரிமைகளை மாற்றவும்:",
    cropStats: [
      { icon: 'fa-bugs', color: 'text-amber-500', title: 'பூச்சி & நோய் கண்டறிதல்', desc: 'அசுவினி, படைப்புழு, இலைக்கரிசல் நோய்த்தொற்று, சிலந்தி பேன் & வெள்ளை ஈக்களை கண்டறியலாம்.' },
      { icon: 'fa-leaf', color: 'text-emerald-500', title: 'இயற்கை முறை மருத்துவம்', desc: 'சான்றளிக்கப்பட்ட வேப்ப எண்ணெய் கரைசல்கள், ட்ரைகோடெர்மா மற்றும் ஜீவாமிர்தம் தயாரிக்கும் முறைகள்.' },
      { icon: 'fa-chart-area', color: 'text-blue-500', title: 'Grad-CAM வரைபடங்கள்', desc: 'துல்லியமாக மருந்து தெளிக்க பாதிக்கப்பட்ட இலை பகுதிகளை AI பெட்டிகள் மூலம் காட்டுகிறது.' }
    ],
    livestockStats: [
      { icon: 'fa-disease', title: 'தோல் நோய்கள் & கட்டிகள்', desc: 'லம்ப்பி ஸ்கின் டிசீஸ் (LSD), படர்தாமரை, சொறி சிரங்கு மற்றும் தோல் அழற்சி.' },
      { icon: 'fa-paw', title: 'குளம்பு அழுகல் நோய்', desc: 'தொற்று குளம்பு அழுகல், கோமாரி (FMD) கொப்புளங்கள் மற்றும் நொண்டாட்டம்.' },
      { icon: 'fa-head-side-cough', title: 'சுவாச & கண் நோய்கள்', desc: 'ராணிக்கேத் நோய் அறிகுறிகள், கண்களில் நீர் வடிதல் மற்றும் நிமோனியா அறிகுறிகள்.' },
      { icon: 'fa-leaf', title: 'ஆயுர்வேத & மூலிகை முறை', desc: 'மஞ்சள்-வேம்பு களிம்பு, சோற்றுக்கற்றாழை மற்றும் மூலிகை தாது உப்புகள்.' }
    ],
    sampleTranslations: {
      'aphids-tomato': { crop: 'தக்காளி (Solanum lycopersicum)', pest: 'பச்சை அசுவினி பூச்சி (Myzus persicae)' },
      'spider-mites-bean': { crop: 'பீன்ஸ் (Phaseolus vulgaris)', pest: 'செஞ்சிலந்தி பேன் (Tetranychus urticae)' },
      'armyworm-corn': { crop: 'மக்காச்சோளம் (Zea mays)', pest: 'படைப்புழு (Spodoptera frugiperda)' },
      'whiteflies-cotton': { crop: 'பருத்தி (Gossypium hirsutum)', pest: 'வெள்ளை ஈ & கரும்பூசணம் (Bemisia tabaci)' },
      'lumpy-skin-cow': { crop: 'பசு / கறவை மாடு (Bos taurus)', pest: 'லம்ப்பி ஸ்கின் நோய் (Lumpy Skin Disease)' },
      'foot-rot-goat': { crop: 'ஆடு (Capra hircus)', pest: 'தொற்று குளம்பு அழுகல் நோய் (Contagious Foot Rot)' },
      'newcastle-poultry': { crop: 'கோழி / பவுல்ட்ரி (Broiler / Layer)', pest: 'ராணிக்கேத் நோய் / நியூகேஸில் நோய் (Newcastle Disease)' }
    },
    camModalTitleCrop: "நேரலை கள கேமரா",
    camModalDescCrop: "பாதிக்கப்பட்ட இலை அல்லது தண்டின் மீது கேமராவை வைக்கவும்",
    camModalTitleVet: "நேரலை கால்நடை கேமரா",
    camModalDescVet: "தோல் கட்டிகள், குளம்புகள் அல்லது கண்கள் மீது கேமராவை வைக்கவும்",
    camModalSub: "AI ஆட்டோ-போகஸ் மற்றும் எக்ஸ்போஷர் செயலில் உள்ளது",
    camCancel: "ரத்து செய்",
    camCaptureCrop: "புகைப்படம் எடு",
    camCaptureVet: "கால்நடை புகைப்படம் எடு",
    errorScanTitle: "AI ஸ்கேன் பிழை",
    errorVetScanTitle: "கால்நடை ஸ்கேன் பிழை"
  },
  kn: {
    appName: "ಅಗ್ರೋ ಬ್ಯಾಟ್‌ಮ್ಯಾನ್",
    appSubtitle: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಮತ್ತು ಪಶುಸಂಗೋಪನೆ AI ವೇದಿಕೆ",
    navCrop: "ಬೆಳೆ ರೋಗ AI",
    navLivestock: "ಪಶು ರೋಗ AI",
    navDoctor: "AI ಕೃಷಿ ವೈದ್ಯ",
    navWeather: "ಹವಾಮಾನ & ಅಪಾಯ",
    navSoil: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ",
    navIrrigation: "ನೀರಾವರಿ & ಇಳುವರಿ",
    navHotspots: "GPS ರೋಗ ನಕ್ಷೆ",
    navAnalytics: "ವಿಶ್ಲೇಷಣೆ",
    navPortal: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    roleFarmer: "ರೈತ",
    roleVet: "ಪಶುವೈದ್ಯ",
    roleOfficer: "ಕೃಷಿ ಅಧಿಕಾರಿ",
    roleAdmin: "ಅಡ್ಮಿನ್",
    offlineMode: "ಆಫ್‌ಲೈನ್ ಮೋಡ್ (TF.js)",
    onlineMode: "ಆನ್‌ಲೈನ್ & ಕ್ಲೌಡ್ ಸಿಂಕ್",
    selectImage: "ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    analyzeButton: "AI ರೋಗನಿದಾನ ಪ್ರಾರಂಭಿಸಿ",
    analyzingText: "AI ಸ್ಕ್ಯಾನಿಂಗ್ ಮತ್ತು ವಿಶ್ಲೇಷಣೆ ನಡೆಯುತ್ತಿದೆ...",
    organicFirstNote: "🌱 ಸಾವಯವಕ್ಕೆ ಆದ್ಯತೆ: ರಾಸಾಯನಿಕ ಮುಕ್ತ ಬೇವಿನ ಎಣ್ಣೆ ಮತ್ತು ಜೀವಾಮೃತ ಚಿಕಿತ್ಸೆಗಳು.",
    severityLabel: "ತೀವ್ರತೆಯ ಮಟ್ಟ",
    confidenceLabel: "AI ಖಚಿತತೆ",
    symptomsTitle: "ಕಂಡುಬಂದ ಲಕ್ಷಣಗಳು",
    causesTitle: "ಮುಖ್ಯ ಕಾರಣಗಳು",
    organicTreatmentsTitle: "ಸಾವಯವ ಹಾಗೂ ಆಯುರ್ವೇದ ಚಿಕಿತ್ಸೆಗಳು",
    preventionTitle: "ಮುಂಜಾಗ್ರತಾ ಕ್ರಮಗಳು",
    recoveryTimelineTitle: "ಗುಣಮುಖವಾಗುವ ಸಮಯ",
    downloadReport: "PDF ವರದಿ ಡೌನ್‌ಲೋಡ್",
    printReport: "ಪ್ರಿಂಟ್ ಮಾಡಿ",
    voiceAssistant: "ಧ್ವನಿ ಸಹಾಯಕ",
    speakPrompt: "ಮಾತನಾಡಿ ಪ್ರಶ್ನೆ ಕೇಳಿ",
    stopSpeaking: "ಧ್ವನಿ ನಿಲ್ಲಿಸಿ",
    weatherRiskTitle: "ರೋಗದ ಅಪಾಯದ ಸೂಚ್ಯಂಕ",
    bestSpraying: "ಸಿಂಪರಣೆಗೆ ಉತ್ತಮ ದಿನ",
    bestIrrigation: "ನೀರಾವರಿಗೆ ಉತ್ತಮ ದಿನ",
    soilScore: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಸ್ಕೋರ್",
    calcYield: "ಇಳುವರಿ ಮತ್ತು ಆದಾಯ",

    mod1Tag: "ಮಾಡ್ಯೂಲ್ 1 • AI ಬೆಳೆ ರೋಗ ಮತ್ತು ಕೀಟ ಪತ್ತೆ",
    mod1Title: "ಬೆಳೆಯ ಆರೋಗ್ಯವನ್ನು ",
    mod1Highlight: "ಸ್ಕ್ಯಾನ್ & ಪರೀಕ್ಷಿಸಿ",
    mod1Desc: "ಎಲೆಗಳು, ಕಾಂಡ ಅಥವಾ ಹಣ್ಣುಗಳ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ನಮ್ಮ AI ಎಂಜಿನ್ ಕೀಟಗಳು, ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಶಿಲೀಂಧ್ರ ರೋಗಗಳನ್ನು ಗುರುತಿಸಿ 100% ಸಾವಯವ ಚಿಕಿತ್ಸೆಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
    mod1SupportedLabel: "20+ ಬೆಂಬಲಿತ ಬೆಳೆಗಳು:",
    mod1DragDrop: "ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳ ಸ್ಪಷ್ಟ ಚಿತ್ರಗಳನ್ನು ಇಲ್ಲಿ ಡ್ರಾಗ್ ಮಾಡಿ, ಅಥವಾ ಕ್ಯಾಮೆರಾ / ಡ್ರೋನ್ ಬಳಸಿ.",
    mod1Browse: "ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ (Browse)",
    mod1LiveCam: "ಲೈವ್ ಕ್ಯಾಮೆರಾ ಸ್ಕ್ಯಾನ್",
    mod1TestSamples: "ಅಥವಾ ಈ ಪರಿಶೀಲಿಸಿದ ಕೃಷಿ ಮಾದರಿಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ:",
    mod1AnalyzingSub: "ಗ್ರ್ಯಾಡ್-ಕ್ಯಾಮ್ ವಿಶ್ಲೇಷಣೆ, ರೋಗದ ತೀವ್ರತೆ ಮತ್ತು ಸಾವಯವ ಚಿಕಿತ್ಸೆಗಳು ಸಿದ್ಧವಾಗುತ್ತಿವೆ...",
    cropsList: ["ಭತ್ತ (Rice)", "ಗೋಧಿ (Wheat)", "ಹತ್ತಿ (Cotton)", "ಮೆಕ್ಕೆಜೋಳ (Maize)", "ಟೊಮೇಟೊ (Tomato)", "ಆಲೂಗಡ್ಡೆ (Potato)", "ಮೆಣಸಿನಕಾಯಿ (Chilli)", "ಕಬ್ಬು (Sugarcane)", "ಬಾಳೆ (Banana)", "ಮಾವು (Mango)", "ಪಪ್ಪಾಯಿ (Papaya)", "ದ್ರಾಕ್ಷಿ (Grapes)", "ಈರುಳ್ಳಿ (Onion)", "ಬದನೆಕಾಯಿ (Brinjal)", "ಸೋಯಾಬೀನ್ (Soybean)", "ಕಡಲೆಕಾಯಿ (Groundnut)", "ಸಿರಿಧಾನ್ಯಗಳು (Millets)", "ದ್ವಿದಳ ಧಾನ್ಯಗಳು (Pulses)", "ತೆಂಗು (Coconut)", "ನಿಂಬೆ ವರ್ಗ (Citrus)"],

    mod2Tag: "ಮಾಡ್ಯೂಲ್ 2 • AI ಪಶು ರೋಗ ಮತ್ತು ಪಶುವೈದ್ಯಕೀಯ ಪತ್ತೆ",
    mod2Title: "ಸಾಕುಪ್ರಾಣಿಗಳಿಗಾಗಿ ",
    mod2Highlight: "ಪಶುವೈದ್ಯಕೀಯ ಸ್ಕ್ಯಾನ್",
    mod2Desc: "ಚರ್ಮದ ಗಾಯಗಳು, ಕಣ್ಣಿನ ಸೋರಿಕೆ, ಗೊರಸು ಊತ ಅಥವಾ ಬಾಯಿಯ ರೋಗಗಳ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ನಮ್ಮ AI ವೈರಲ್/ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗಗಳನ್ನು ಗುರುತಿಸಿ ಆಯುರ್ವೇದ ಚಿಕಿತ್ಸೆಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
    mod2SupportedLabel: "11+ ಬೆಂಬಲಿತ ಪ್ರಾಣಿಗಳು:",
    mod2TestSamples: "ಅಥವಾ ಪರಿಶೀಲಿಸಿದ ಪಶುವೈದ್ಯಕೀಯ ಮಾದರಿಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ:",
    mod2Analyzing: "ಪಶುವೈದ್ಯಕೀಯ AI ಸ್ಕ್ಯಾನ್ ನಡೆಯುತ್ತಿದೆ...",
    mod2AnalyzingSub: "ಗಾಯದ ತೀವ್ರತೆ, ವೈರಲ್ ಲಕ್ಷಣಗಳು ಮತ್ತು ಆಯುರ್ವೇದ ಚಿಕಿತ್ಸೆಗಳು ಸಿದ್ಧವಾಗುತ್ತಿವೆ...",
    animalsList: ["ಹಸು (Cow)", "ಎಮ್ಮೆ (Buffalo)", "ಮೇಕೆ (Goat)", "ಕುರಿ (Sheep)", "ಕುದುರೆ (Horse)", "ಹಂದಿ (Pig)", "ನಾಯಿ (Dog)", "ಕೋಳಿ (Poultry)", "ಬಾತುಕೋಳಿ (Duck)", "ಮೊಲ (Rabbit)", "ಒಂಟೆ (Camel)"],

    mod3Tag: "ಮಾಡ್ಯೂಲ್ 3 • 24/7 ಧ್ವನಿ & ಚಾಟ್ ಸಹಾಯಕ",
    mod3Title: "AI ಕೃಷಿ ವೈದ್ಯ & ",
    mod3Highlight: "ಕೃಷಿ ಸಲಹೆಗಾರ",
    mod3Desc: "ಸಾವಯವ ಬೆಳೆ ರಕ್ಷಣೆ, ಆಯುರ್ವೇದ ಪಶು ಪಾಲನೆ, ಮಣ್ಣಿನ ಪೋಷಣೆ ಅಥವಾ ಸರ್ಕಾರಿ ಕೃಷಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಏನೆಲ್ಲಾ ಕೇಳಿ.",
    mod3Placeholder: "ಸೈನಿಕ ಹುಳು, ಕಾಲು-ಬಾಯಿ ರೋಗ, ಬೇವಿನ ಸಿಂಪರಣೆ ಅಥವಾ ಹವಾಮಾನದ ಬಗ್ಗೆ ಕೇಳಿ...",
    mod3Send: "ಕಳುಹಿಸಿ",
    mod3Clear: "ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ",
    mod3QuickQ: "ಪ್ರಮುಖ ತ್ವರಿತ ಪ್ರಶ್ನೆಗಳು:",
    mod3Q1: "ಹಸಿರು ಹೇನು (Aphids) ನಿಯಂತ್ರಣಕ್ಕೆ ಸಾವಯವ ಬೇವಿನ ಎಣ್ಣೆ ದ್ರಾವಣ ಹೇಗೆ ತಯಾರಿಸಬೇಕು?",
    mod3Q2: "ಹಸುಗಳ ಕಾಲು-ಬಾಯಿ ರೋಗಕ್ಕೆ (FMD) ಆಯುರ್ವೇದ ಚಿಕಿತ್ಸೆ ಏನು?",
    mod3Q3: "ಟೊಮೇಟೊ ಎಲೆ ಮುದುರುವ ರೋಗವನ್ನು ನೈಸರ್ಗಿಕವಾಗಿ ಹೇಗೆ ಗುಣಪಡಿಸಬೇಕು?",
    mod3Q4: "ಮಣ್ಣಿನ ಆರೋಗ್ಯಕ್ಕೆ ಜೀವಾಮೃತದ ಪ್ರಯೋಜನಗಳೇನು?",

    mod4Tag: "ಮಾಡ್ಯೂಲ್ 4 • ಕೃಷಿ-ಹವಾಮಾನ & ರೋಗದ ಅಪಾಯದ ಮುನ್ಸೂಚನೆ",
    mod4Title: "ಹವಾಮಾನ ಮಾಹಿತಿ & ",
    mod4Highlight: "ಅಪಾಯ ಸೂಚ್ಯಂಕ",
    mod4Desc: "ರಿಯಲ್-ಟೈಮ್ ಹವಾಮಾನ ಟ್ರ್ಯಾಕಿಂಗ್. ಹೆಚ್ಚಿನ ತೇವಾಂಶ (>80%) ಮತ್ತು ಬೆಚ್ಚಗಿನ ತಾಪಮಾನವು ಶಿಲೀಂಧ್ರ ರೋಗಗಳು ಮತ್ತು ಕೀಟಗಳ ಬೆಳವಣಿಗೆಗೆ ಕಾರಣವಾಗುತ್ತದೆ.",
    mod4LiveMetrics: "ಲೈವ್ ಹವಾಮಾನ ಅಂಕಿಅಂಶಗಳು",
    mod4Temp: "ತಾಪಮಾನ",
    mod4Humidity: "ತೇವಾಂಶ (Humidity)",
    mod4Wind: "ಗಾಳಿಯ ವೇಗ",
    mod4Rain: "ಮಳೆಯ ಸಾಧ್ಯತೆ",
    mod4RiskTitle: "ರೋಗದ ಅಪಾಯದ ಮಟ್ಟ",
    mod4RiskAlert: "ಶಿಲೀಂಧ್ರ ಮತ್ತು ಅಂಗಮಾರಿ ರೋಗದ (Blight) ಹೆಚ್ಚಿನ ಅಪಾಯದ ಎಚ್ಚರಿಕೆ",
    mod4RiskDesc: "ಹೆಚ್ಚಿನ ತೇವಾಂಶ (>85%) ಮತ್ತು ಸಾಧಾರಣ ತಾಪಮಾನವು ಲೇಟ್ ಬ್ಲೈಟ್ ಮತ್ತು ಬೂದಿ ರೋಗಕ್ಕೆ ಅನುಕೂಲಕರವಾಗಿದೆ. ಸಂಜೆ ನೀರಾವರಿ ತಪ್ಪಿಸಿ ಮತ್ತು 48 ಗಂಟೆಗಳ ಒಳಗೆ ಬೇವಿನ ಅಥವಾ ತಾಮ್ರದ ಸಿಂಪರಣೆ ಮಾಡಿ.",
    mod4ForecastTitle: "7-ದಿನಗಳ ಕೃಷಿ-ಹವಾಮಾನ & ಸಿಂಪರಣೆ ಸಲಹೆ",

    mod5Tag: "ಮಾಡ್ಯೂಲ್ 5 • ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ & ಪೋಷಣೆ ಸಲಹೆಗಾರ",
    mod5Title: "ಮಣ್ಣಿನ NPK & ",
    mod5Highlight: "ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶ ಕೇಂದ್ರ",
    mod5Desc: "ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿಗಳನ್ನು (pH, ಸಾರಜನಕ, ರಂಜಕ, ಪೊಟ್ಯಾಶಿಯಂ) ವಿಶ್ಲೇಷಿಸಿ ಕಸ್ಟಮೈಸ್ ಮಾಡಿದ ಸಾವಯವ ಗೊಬ್ಬರ ಮತ್ತು ಜೀವಾಮೃತ ಡೋಸೇಜ್ ಪಡೆಯಿರಿ.",
    mod5ScoreTitle: "ಒಟ್ಟು ಮಣ್ಣಿನ ಗುಣಮಟ್ಟದ ಸ್ಕೋರ್",
    mod5PhLabel: "pH ಮಟ್ಟ (ಸಮತೋಲಿತ / ಉತ್ತಮ)",
    mod5OrganicLabel: "ಸಾವಯವ ಇಂಗಾಲ (Organic Matter)",
    mod5RecTitle: "ಸಾವಯವ ಗೊಬ್ಬರಗಳ ಶಿಫಾರಸುಗಳು & ಪ್ರಮಾಣ",

    mod6Tag: "ಮಾಡ್ಯೂಲ್ 6 • ಸ್ಮಾರ್ಟ್ ಜಲ ನಿರ್ವಹಣೆ & ಆದಾಯ ಮುನ್ಸೂಚನೆ",
    mod6Title: "ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ ವೇಳಾಪಟ್ಟಿ & ",
    mod6Highlight: "ಇಳುವರಿ ಆದಾಯ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
    mod6Desc: "ಬಾಷ್ಪೀಕರಣ ಲೆಕ್ಕಾಚಾರಗಳ ಆಧಾರದ ಮೇಲೆ ನೀರಿನ ಬಳಕೆಯನ್ನು ಆಪ್ಟಿಮೈಜ್ ಮಾಡಿ ಮತ್ತು ಪ್ರಸ್ತುತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳ ಆಧಾರದ ಮೇಲೆ ಬೆಳೆ ಆದಾಯವನ್ನು ಅಂದಾಜು ಮಾಡಿ.",
    mod6CalcBtn: "ನೀರು ಮತ್ತು ಆದಾಯವನ್ನು ಲೆಕ್ಕಹಾಕಿ",
    mod6EstYield: "ಅಂದಾಜು ಒಟ್ಟು ಇಳುವರಿ",
    mod6EstRevenue: "ಅಂದಾಜು ಮಾರುಕಟ್ಟೆ ಆದಾಯ",
    mod6WaterSaved: "ಡ್ರಿಪ್/ಸ್ಪ್ರಿಂಕ್ಲರ್ ಮೂಲಕ ಉಳಿತಾಯವಾದ ನೀರು",

    mod7Tag: "ಮಾಡ್ಯೂಲ್ 7 • ಲೈವ್ GPS (GIS) ಸಾಂಕ್ರಾಮಿಕ ಟ್ರ್ಯಾಕರ್",
    mod7Title: "ಲೈವ್ GPS ಸಾಂಕ್ರಾಮಿಕ & ",
    mod7Highlight: "ಕೀಟಗಳ ಉಪದ್ರವ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು",
    mod7Desc: "ವಿವಿಧ ಜಿಲ್ಲೆಗಳಲ್ಲಿ ಸೈನಿಕ ಹುಳು, ಲಂಪಿ ಸ್ಕಿನ್ ರೋಗ ಮತ್ತು ಮಿಡತೆಗಳ ದಾಳಿಯನ್ನು ಗಮನಿಸುವ ರಿಯಲ್-ಟೈಮ್ ಕಣ್ಗಾವಲು ನಕ್ಷೆ.",
    mod7ReportBtn: "🚨 ಸ್ಥಳೀಯ ಉಪದ್ರವವನ್ನು ವರದಿ ಮಾಡಿ",
    mod7ActiveAlerts: "ಸಕ್ರಿಯ ಜಿಲ್ಲಾ ಉಪದ್ರವ ಮಾಹಿತಿ",

    mod8Tag: "ಮಾಡ್ಯೂಲ್ 8 • ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮಾಹಿತಿ & ರೋಗಗಳ ಅಂಕಿಅಂಶಗಳು",
    mod8Title: "ಪ್ರಾದೇಶಿಕ ಕೃಷಿ ಅಂಕಿಅಂಶಗಳು & ",
    mod8Highlight: "ರೋಗಗಳ ಪ್ರವೃತ್ತಿ",
    mod8Desc: "ಬೆಳೆ ಮತ್ತು ಪಶು ವಿಭಾಗಗಳಲ್ಲಿ 14,000 ಕ್ಕೂ ಹೆಚ್ಚು AI ಸ್ಕ್ಯಾನ್‌ಗಳಿಂದ ಸಂಗ್ರಹಿಸಿದ ಮಾಹಿತಿ ಮತ್ತು ಸಾವಯವ ಪ್ರಗತಿ.",
    mod8TotalScans: "ಒಟ್ಟು ನಡೆಸಿದ AI ಸ್ಕ್ಯಾನ್‌ಗಳು",
    mod8OrganicAdoption: "ಸಾವಯವ ವಿಧಾನಗಳ ಅಳವಡಿಕೆ",
    mod8ResolvedCases: "ಯಶಸ್ವಿಯಾಗಿ ಗುಣಮುಖವಾದ ಪ್ರಕರಣಗಳು",
    mod8TopDiseases: "ಹೆಚ್ಚು ಗುರುತಿಸಲಾದ ಬೆಳೆ & ಪಶು ರೋಗಗಳು",

    roleVetTitle: "ಪಶುಗಳ ಆರೋಗ್ಯ & ಲಸಿಕೆ ಕಮಾಂಡ್ ಸೆಂಟರ್",
    roleVetSub: "ತುರ್ತು ಪಶು ಸ್ಕ್ಯಾನ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, FMD ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ಆಯುರ್ವೇದ ಶಿಫಾರಸುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    roleOfficerTitle: "ಪ್ರಾದೇಶಿಕ ರೋಗ ನಿಯಂತ್ರಣ & ಸಬ್ಸಿಡಿ ಪೋರ್ಟಲ್",
    roleOfficerSub: "ಜಿಲ್ಲೆಯಾದ್ಯಂತ ರೋಗ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಪ್ರಸಾರ ಮಾಡಿ, ಸಾವಯವ ಕೃಷಿ ಅಂಕಿಅಂಶಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು FPO ಸಾವಯವ ಗೊಬ್ಬರ ಸಬ್ಸಿಡಿಗಳನ್ನು ಹಂಚಿಕೆ ಮಾಡಿ.",
    roleAdminTitle: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಆರೋಗ್ಯ & AI ಟೆಲಿಮೆಟ್ರಿ",
    roleAdminSub: "ಜೆಮಿನಿ ವಿಷನ್ AI ವಿಳಂಬ, TF.js ಆಫ್‌ಲೈನ್ ಕ್ಯಾಶಿಂಗ್ ಮತ್ತು ಬಹುಭಾಷಾ ನಿಘಂಟು ಸಿಂಕ್ರೊನೈಜೇಷನ್ ಅನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ.",
    roleFarmerTitle: "ರೈತ ಪೋರ್ಟಲ್ ಸಕ್ರಿಯವಾಗಿದೆ",
    roleFarmerSub: "ನೀವು ಪ್ರಸ್ತುತ ರೈತ ಮೋಡ್‌ನಲ್ಲಿದ್ದೀರಿ. ಬೆಳೆ ಪರೀಕ್ಷೆ, ಪಶು ರೋಗನಿದಾನ, AI ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಲು ಅಥವಾ ಹವಾಮಾನ ಮತ್ತು ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು ನೋಡಲು ಮೇಲಿನ ಟ್ಯಾಬ್‌ಗಳನ್ನು ಬಳಸಿ!",
    switchVet: "ಪಶುವೈದ್ಯ (Vet) ಪೋರ್ಟಲ್‌ಗೆ ಬದಲಾಯಿಸಿ",
    switchOfficer: "ಕೃಷಿ ಅಧಿಕಾರಿ ಪೋರ್ಟಲ್‌ಗೆ ಬದಲಾಯಿಸಿ",
    switchAdmin: "ಅಡ್ಮಿನ್ ಪೋರ್ಟಲ್‌ಗೆ ಬದಲಾಯಿಸಿ",

    badgeCrops: "20+ ಬೆಳೆಗಳು",
    badgeAnimals: "11+ ಪ್ರಾಣಿಗಳು",
    badgeVoice: "ಧ್ವನಿ AI",
    badgeGIS: "ಲೈವ್ GPS",

    offlineBannerText: "⚡ TF.js ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ. ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವಿಲ್ಲದೆ ಮೊಬೈಲ್‌ನெட் + ಯೋಲೋ (YOLO) ಪರೀಕ್ಷೆ ನಡೆಯುತ್ತಿದೆ.",
    switchCloudBtn: "ಕ್ಲೌಡ್ ವಿಷನ್‌ಗೆ ಬದಲಾಯಿಸಿ",
    footerAbout: "ಎಂಟರ್‌ಪ್ರೈಸ್ AI ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಮತ್ತು ಪಶುಸಂಗೋಪನೆ ವೇದಿಕೆ. ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಪ್ರದೇಶಗಳಲ್ಲಿ ಸುಸ್ಥಿರ, 100% ಸಾವಯವ ಕೃಷಿಯನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುತ್ತಿದೆ.",
    orgPriorityBadge: "🌱 100% ಸಾವಯವ ಆದ್ಯತೆ",
    vetCertBadge: "🩺 ಪಶುವೈದ್ಯ ಪ್ರಮಾಣೀಕೃತ AI",
    modListTitle: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮಾಡ್ಯೂಲ್‌ಗಳು",
    helpListTitle: "ತುರ್ತು ಸಹಾಯವಾಣಿಗಳು (ಭಾರತ / ಜಾಗತಿಕ)",
    accessListTitle: "ಪ್ರವೇಶ ಪೋರ್ಟಲ್‌ಗಳು",
    accessListSub: "ಕ್ಲಿನಿಕಲ್ ಪ್ರಕರಣಗಳು ಅಥವಾ ಜಿಲ್ಲಾ ಸಬ್ಸಿಡಿಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಬಳಕೆದಾರ ಹಕ್ಕುಗಳನ್ನು ಬದಲಾಯಿಸಿ:",
    cropStats: [
      { icon: 'fa-bugs', color: 'text-amber-500', title: 'ಕೀಟ ಮತ್ತು ರೋಗ ಗುರುತಿಸುವಿಕೆ', desc: 'ಗಿಡಹೇನು (Aphids), ಸೈನ್ಯದ ಹುಳು, ಎಲೆಚುಕ್ಕೆ ರೋಗ, ಕೆಂಪು ನುಸಿ ಮತ್ತು ಬಿಳಿ ನೊಣಗಳನ್ನು ಪತ್ತೆ ಮಾಡಿ.' },
      { icon: 'fa-leaf', color: 'text-emerald-500', title: 'ಸಾವಯವ ಚಿಕಿತ್ಸೆ ಆದ್ಯತೆ', desc: 'ಪ್ರಮಾಣೀಕೃತ ಬೇವಿನ ಎಣ್ಣೆ ದ್ರಾವಣಗಳು, ಟ್ರೈಕೋಡರ್ಮಾ ಮತ್ತು ಜೀವಾಮೃತ ತಯಾರಿಕಾ ವಿಧಾನಗಳು.' },
      { icon: 'fa-chart-area', color: 'text-blue-500', title: 'Grad-CAM ಶಾಖದ ನಕ್ಷೆಗಳು', desc: 'ನಿಖರವಾದ ಸಿಂಪರಣೆಗಾಗಿ ಸೋಂಕಿತ ಎಲೆಯ ಭಾಗಗಳನ್ನು AI ಪೆಟ್ಟಿಗೆಗಳ ಮೂಲಕ ಎತ್ತಿ ತೋರಿಸುತ್ತದೆ.' }
    ],
    livestockStats: [
      { icon: 'fa-disease', title: 'ಚರ್ಮದ ರೋಗಗಳು ಮತ್ತು ಗಂಟುಗಳು', desc: 'ಲಂಪಿ ಸ್ಕಿನ್ ಡಿಶೀಜ್ (LSD), ದದ್ದುಗಳು, ಕಜ್ಜಿ ಹುಳುಗಳು ಮತ್ತು ಚರ್ಮದ ಉರಿಯೂತ.' },
      { icon: 'fa-paw', title: 'ಗೊರಸು ಕೊಳೆತ ರೋಗ', desc: 'ಸಾಂಕ್ರಾಮಿಕ ಗೊರಸು ಕೊಳೆತ, ಕಾಲು ಮತ್ತು ಬಾಯಿ ರೋಗ (FMD) ಗುಳ್ಳೆಗಳು ಮತ್ತು ಕುಂಟುವಿಕೆ.' },
      { icon: 'fa-head-side-cough', title: 'ಉಸಿರಾಟ ಮತ್ತು ಕಣ್ಣಿನ ರೋಗಗಳು', desc: 'ರಾಣಿಖೇತ್ ರೋಗದ ಲಕ್ಷಣಗಳು, ಕಣ್ಣಿನಿಂದ ನೀರು ಸುರಿಯುವುದು ಮತ್ತು ನ್ಯುಮೋನಿಯಾ ಚಿಹ್ನೆಗಳು.' },
      { icon: 'fa-leaf', title: 'ಆಯುರ್ವೇದ ಮತ್ತು ಗಿಡಮೂಲಿಕೆ ಚಿಕಿತ್ಸೆ', desc: 'ಅರಿಶಿನ-ಬೇವು ಗಾಯದ ಲೇಪನ, ಲೋಳೆಸರ ಮತ್ತು ಗಿಡಮೂಲಿಕೆ ಖನಿಜ ಲವಣಗಳ ಆಹಾರ.' }
    ],
    sampleTranslations: {
      'aphids-tomato': { crop: 'ಟೊಮೆಟೊ (Solanum lycopersicum)', pest: 'ಹಸಿರು ಗಿಡಹೇನು / ಎಫಿಡ್ಸ್ (Myzus persicae)' },
      'spider-mites-bean': { crop: 'ಬೀನ್ಸ್ / ಹುರಳಿಕಾಯಿ (Phaseolus vulgaris)', pest: 'ಕೆಂಪು ಜೇಡ ನುಸಿ (Tetranychus urticae)' },
      'armyworm-corn': { crop: 'ಮೆಕ್ಕೆಜೋಳ (Zea mays)', pest: 'ಸೈನ್ಯದ ಹುಳು (Spodoptera frugiperda)' },
      'whiteflies-cotton': { crop: 'ಹತ್ತಿ (Gossypium hirsutum)', pest: 'ಬಿಳಿ ನೊಣ & ಕಪ್ಪು ಬೂಸು (Bemisia tabaci)' },
      'lumpy-skin-cow': { crop: 'ಹಸು / ಹೈನುಗಾರಿಕೆ (Bos taurus)', pest: 'ಲಂಪಿ ಸ್ಕಿನ್ ರೋಗ / ಗಂಟು ಚರ್ಮ ರೋಗ (Lumpy Skin Disease)' },
      'foot-rot-goat': { crop: 'ಮೇಕೆ (Capra hircus)', pest: 'ಸಾಂಕ್ರಾಮಿಕ ಗೊರಸು ಕೊಳೆತ ರೋಗ (Contagious Foot Rot)' },
      'newcastle-poultry': { crop: 'ಕೋಳಿ ಸಾಕಾಣಿಕೆ (Broiler / Layer)', pest: 'ರಾಣಿಖೇತ್ ರೋಗ / ನ್ಯೂಕ್ಯಾಸಲ್ ರೋಗ (Newcastle Disease)' }
    },
    camModalTitleCrop: "ಲೈವ್ ಫೀಲ್ಡ್ ಕ್ಯಾಮೆರಾ ಫೀಡ್",
    camModalDescCrop: "ಸೋಂಕಿತ ಎಲೆ ಅಥವಾ ಕಾಂಡದ ಮೇಲೆ ಫೋನ್ ಕ್ಯಾಮೆರಾ ಹಿಡಿಯಿರಿ",
    camModalTitleVet: "ಲೈವ್ ಪಶು ರೋಗನಿರ್ಣಯ ಕ್ಯಾಮೆರಾ",
    camModalDescVet: "ಚರ್ಮದ ಗುಳ್ಳೆಗಳು, ಗೊರಸುಗಳು ಅಥವಾ ಕಣ್ಣುಗಳ ಮೇಲೆ ಕ್ಯಾಮೆರಾ ಹಿಡಿಯಿರಿ",
    camModalSub: "AI ಆಟೋ-ಫೋಕಸ್ ಮತ್ತು ಎಕ್ಸ್‌ಪೋಶರ್ ಹೊಂದಾಣಿಕೆ ಸಕ್ರಿಯವಾಗಿದೆ",
    camCancel: "ರದ್ದುಮಾಡಿ",
    camCaptureCrop: "ಫೀಲ್ಡ್ ಫೋಟೋ ತೆಗೆದುಕೊಳ್ಳಿ",
    camCaptureVet: "ಪಶು ರೋಗನಿರ್ಣಯ ಫೋಟೋ ತೆಗೆದುಕೊಳ್ಳಿ",
    errorScanTitle: "AI ಸ್ಕ್ಯಾನ್ ದೋಷ",
    errorVetScanTitle: "ಪಶು ರೋಗನಿರ್ಣಯ ದೋಷ"
  },
  mr: {
    appName: "अ‍ॅग्रो बॅटमॅन (AgroBATMAN)",
    appSubtitle: "स्मार्ट कृषी आणि पशुधन एआय बुद्धिमत्ता मंच",
    navCrop: "पीक रोग एआय",
    navLivestock: "पशुधन एआय",
    navDoctor: "एआय शेती डॉक्टर",
    navWeather: "हवामान व धोका",
    navSoil: "माती परीक्षण",
    navIrrigation: "सिंचन आणि उत्पन्न",
    navHotspots: "जीपीएस रोग नकाशा",
    navAnalytics: "विश्लेषण",
    navPortal: "डॅशबोर्ड",
    roleFarmer: "शेतकरी",
    roleVet: "पशुवैद्यक (Vet)",
    roleOfficer: "कृषि अधिकारी",
    roleAdmin: "अ‍ॅडमिन",
    offlineMode: "ऑफलाइन मोड (TF.js सक्रिय)",
    onlineMode: "ऑनलाइन व क्लाउड सिंक",
    selectImage: "फोटो निवडा किंवा अपलोड करा",
    analyzeButton: "एआय निदान सुरू करा",
    analyzingText: "डीप एआय स्कॅन आणि ग्रॅड-कॅम विश्लेषण सुरू आहे...",
    organicFirstNote: "🌱 सेंद्रिय शेतीला प्राधान्य: हानिकारक रसायनांशिवाय नैसर्गिक व आयुर्वेदिक उपचार.",
    severityLabel: "तीव्रता पातळी",
    confidenceLabel: "एआय अचूकता",
    symptomsTitle: "आढळलेली लक्षणे",
    causesTitle: "रोगाची मुख्य कारणे",
    organicTreatmentsTitle: "प्रमाणित सेंद्रिय व आयुर्वेदिक उपचार",
    preventionTitle: "भविष्यातील प्रतिबंधात्मक उपाय",
    recoveryTimelineTitle: "बरे होण्याचा कालावधी",
    downloadReport: "पीडीएफ अहवाल डाउनलोड करा",
    printReport: "प्रिंट करा",
    voiceAssistant: "व्हॉइस असिस्टंट",
    speakPrompt: "बोलून प्रश्न विचारा",
    stopSpeaking: "आवाज बंद करा",
    weatherRiskTitle: "रोग धोका निर्देशांक",
    bestSpraying: "फवारणीसाठी उत्तम दिवस",
    bestIrrigation: "पाणी देण्यासाठी उत्तम दिवस",
    soilScore: "माती आरोग्य गुण",
    calcYield: "उत्पन्न व नफा अंदाज",

    mod1Tag: "मॉड्यूल १ • एआय पीक रोग आणि कीड निदान",
    mod1Title: "पिकांच्या आरोग्याचे ",
    mod1Highlight: "स्कॅन आणि निदान करा",
    mod1Desc: "पाने, खोड किंवा फळांचे फोटो अपलोड करा. आमचे एआय इंजिन कीड, जिवाणू आणि बुरशीजन्य रोगांची ओळख पटवते आणि १००% सेंद्रिय व वनस्पतीजन्य उपचारांचा सल्ला देते.",
    mod1SupportedLabel: "२०+ समर्थित पिके:",
    mod1DragDrop: "रोगग्रस्त पानांचे स्पष्ट फोटो येथे ड्रॅग आणि ड्रॉप करा, किंवा थेट कॅमेरा / ड्रोनचा वापर करा.",
    mod1Browse: "फाईल निवडा (Browse)",
    mod1LiveCam: "थेट कॅमेरा स्कॅन",
    mod1TestSamples: "किंवा खालील प्रमाणित भारतीय शेती नमुन्यांची चाचणी करा:",
    mod1AnalyzingSub: "ग्रॅड-कॅम विश्लेषण, रोगाची तीव्रता आणि सेंद्रिय उपचार तयार होत आहेत...",
    cropsList: ["भात (Rice)", "गहू (Wheat)", "कापूस (Cotton)", "मका (Maize)", "टोमॅटो (Tomato)", "बटाटा (Potato)", "मिरची (Chilli)", "ऊस (Sugarcane)", "केळी (Banana)", "आंबा (Mango)", "पपई (Papaya)", "द्राक्षे (Grapes)", "कांदा (Onion)", "वांगी (Brinjal)", "सोयाबीन (Soybean)", "भुईमूग (Groundnut)", "तृणधान्य (Millets)", "कडधान्ये (Pulses)", "नारळ (Coconut)", "लिंबूवर्गीय (Citrus)"],

    mod2Tag: "मॉड्यूल २ • एआय पशुधन रोग आणि पशुवैद्यकीय निदान",
    mod2Title: "पाळीव प्राण्यांसाठी ",
    mod2Highlight: "पशुवैद्यकीय स्कॅन",
    mod2Desc: "त्वचेवरील जखमा, डोळ्यांतील स्त्राव, खुरांना आलेली सूज किंवा तोंडाचे फोटो अपलोड करा. आमचे एआय विषाणूजन्य/जिवाणूजन्य रोगांचे निदान करते आणि आयुर्वेदिक उपचारांचा सल्ला देते.",
    mod2SupportedLabel: "११+ समर्थित प्राणी:",
    mod2TestSamples: "किंवा प्रमाणित पशुवैद्यकीय क्लिनिकल नमुन्यांची चाचणी करा:",
    mod2Analyzing: "पशुवैद्यकीय एआय स्कॅन सुरू आहे...",
    mod2AnalyzingSub: "जखमांची तीव्रता, लक्षणे आणि आयुर्वेदिक उपचार तयार होत आहेत...",
    animalsList: ["गाय (Cow)", "म्हैस (Buffalo)", "शेळी (Goat)", "मेंढी (Sheep)", "घोडा (Horse)", "डुक्कर (Pig)", "कुत्रा (Dog)", "कोंबडी (Poultry)", "बदक (Duck)", "ससा (Rabbit)", "उंट (Camel)"],

    mod3Tag: "मॉड्यूल ३ • २४x७ व्हॉइस आणि चॅट सहाय्यक",
    mod3Title: "एआय शेती डॉक्टर आणि ",
    mod3Highlight: "कृषी सल्लागार",
    mod3Desc: "सेंद्रिय पीक संरक्षण, आयुर्वेदिक पशुधन काळजी, मातीचे पोषण किंवा सरकारी कृषी योजनांबद्दल काहीही विचारा.",
    mod3Placeholder: "लष्करी अळी, गायीचा लाळ्या खुरकूत, कडूनिंब फवारणी किंवा हवामानाबद्दल विचारा...",
    mod3Send: "पाठवा",
    mod3Clear: "चॅट साफ करा",
    mod3QuickQ: "महत्त्वाचे त्वरित प्रश्न:",
    mod3Q1: "मावा किडीसाठी सेंद्रिय कडूनिंबाची फवारणी कशी तयार करावी?",
    mod3Q2: "गायीच्या खुरांच्या आजारावर आयुर्वेदिक उपाय काय आहे?",
    mod3Q3: "टोमॅटोवरील पिवळ्या पानांचा रोग नैसर्गिकरित्या कसा बरा करावा?",
    mod3Q4: "मातीच्या आरोग्यासाठी जीवामृताचे काय फायदे आहेत?",

    mod4Tag: "मॉड्यूल ४ • कृषी-हवामानशास्त्र आणि रोग धोका अंदाज",
    mod4Title: "हवामान बुद्धिमत्ता आणि ",
    mod4Highlight: "धोका निर्देशांक",
    mod4Desc: "रिअल-टाइम हवामान ट्रॅकिंग. उच्च आर्द्रता (>८०%) आणि उबदार तापमान बुरशीजन्य रोग आणि कीड प्रादुर्भावाचा धोका वाढवते.",
    mod4LiveMetrics: "थेट हवामान आकडेवारी",
    mod4Temp: "तापमान",
    mod4Humidity: "आर्द्रता (Humidity)",
    mod4Wind: "वाऱ्याचा वेग",
    mod4Rain: "पावसाची शक्यता",
    mod4RiskTitle: "रोग धोका पातळी",
    mod4RiskAlert: "बुरशीजन्य आणि करपा रोगाचा उच्च धोका सावधानता",
    mod4RiskDesc: "उच्च आर्द्रता (>८५%) आणि मध्यम तापमान लेट ब्लाइट आणि भुरी रोगासाठी पोषक आहे. संध्याकाळी पाणी देणे टाळा आणि ४८ तासांत कडूनिंब किंवा तांबेयुक्त फवारणी करा.",
    mod4ForecastTitle: "७-दिवसीय कृषी-हवामान आणि फवारणी सल्ला",

    mod5Tag: "मॉड्यूल ५ • माती परीक्षण आणि पोषण सल्ला",
    mod5Title: "माती एनपीके (NPK) आणि ",
    mod5Highlight: "सूक्ष्म अन्नद्रव्य केंद्र",
    mod5Desc: "माती परीक्षण अहवाल (pH, नायट्रोजन, फॉस्फरस, पोटॅशियम) तपासा आणि सेंद्रिय खते व जीवामृत वापराचे अचूक वेळापत्रक मिळवा.",
    mod5ScoreTitle: "एकूण माती गुणवत्ता गुण",
    mod5PhLabel: "pH पातळी (तटस्थ / उत्तम)",
    mod5OrganicLabel: "सेंद्रिय कर्ब (Organic Matter)",
    mod5RecTitle: "सेंद्रिय खत शिफारसी आणि डोस",

    mod6Tag: "मॉड्यूल ६ • स्मार्ट पाणी व्यवस्थापन आणि आर्थिक अंदाज",
    mod6Title: "स्मार्ट सिंचन वेळापत्रक आणि ",
    mod6Highlight: "उत्पन्न महसूल कॅल्क्युलेटर",
    mod6Desc: "बाष्पीभवन गणनेनुसार पाण्याचा वापर अनुकूल करा आणि सध्याच्या बाजारभावानुसार उत्पन्नाचा व नफ्याचा अंदाज लावा.",
    mod6CalcBtn: "पाणी आणि महसूल गणना करा",
    mod6EstYield: "अंदाजित एकूण उत्पन्न",
    mod6EstRevenue: "अंदाजित बाजार महसूल",
    mod6WaterSaved: "ठिबक/तुषार सिंचनामुळे वाचलेले पाणी",

    mod7Tag: "मॉड्यूल ७ • थेट जीपीएस (GIS) साथीचे रोग ट्रॅकर",
    mod7Title: "थेट जीपीएस (GIS) साथीचे रोग आणि ",
    mod7Highlight: "कीड प्रादुर्भाव हॉटस्पॉट्स",
    mod7Desc: "विविध जिल्ह्यांमधील लष्करी अळी, लंपी स्किन रोग आणि टोळधाडीचा मागोवा घेणारा थेट पाळत ठेवणे नकाशा.",
    mod7ReportBtn: "🚨 स्थानिक प्रादुर्भाव नोंदवा",
    mod7ActiveAlerts: "सक्रिय जिल्हा प्रादुर्भाव सूचना",

    mod8Tag: "मॉड्यूल ८ • प्लॅटफॉर्म बुद्धिमत्ता आणि रोग आकडेवारी",
    mod8Title: "प्रादेशिक कृषी आकडेवारी आणि ",
    mod8Highlight: "रोगांचा कल",
    mod8Desc: "पीक आणि पशुधन क्षेत्रांमधील १४,००० हून अधिक एआय स्कॅन्समधून मिळालेली आकडेवारी आणि सेंद्रिय शेतीची प्रगती.",
    mod8TotalScans: "एकूण एआय स्कॅन्स",
    mod8OrganicAdoption: "सेंद्रिय उपायांचा अवलंब",
    mod8ResolvedCases: "यशस्वीरित्या बरे झालेले रुग्ण",
    mod8TopDiseases: "सर्वाधिक आढळलेले पीक व पशुधन रोग",

    roleVetTitle: "पशुधन आरोग्य आणि लसीकरण नियंत्रण केंद्र",
    roleVetSub: "तातडीचे पशुधन स्कॅन तपासा, एफएमडी (FMD) लसीकरण वेळापत्रक व्यवस्थापित करा आणि आयुर्वेदिक उपचारांची पडताळणी करा.",
    roleOfficerTitle: "प्रादेशिक रोग नियंत्रण आणि अनुदान पोर्टल",
    roleOfficerSub: "जिल्हाभर रोगाच्या सूचना प्रसारित करा, सेंद्रिय शेतीची आकडेवारी तपासा आणि एफपीओ (FPO) सेंद्रिय खत अनुदान वितरित करा.",
    roleAdminTitle: "प्लॅटफॉर्म आरोग्य आणि एआय टेलिमेट्री",
    roleAdminSub: "जेमिनी व्हिजन एआय लेटनसी, टीएफ.जेएस (TF.js) ऑफलाइन कॅशिंग आणि बहुभाषिक शब्दकोश सिंक्रोनायझेशनवर लक्ष ठेवा.",
    roleFarmerTitle: "शेतकरी पोर्टल सक्रिय आहे",
    roleFarmerSub: "तुम्ही सध्या शेतकरी मोडमध्ये आहात. पीक तपासणी, पशुधन निदान, एआय शेती डॉक्टरशी संवाद किंवा हवामान आणि मातीचे आरोग्य तपासण्यासाठी वरील टॅब वापरा!",
    switchVet: "पशुवैद्यक (Vet) पोर्टलवर जा",
    switchOfficer: "कृषी अधिकारी पोर्टलवर जा",
    switchAdmin: "अ‍ॅडमिन पोर्टलवर जा",

    badgeCrops: "२०+ पिके",
    badgeAnimals: "११+ प्राणी",
    badgeVoice: "व्हॉइस एआय",
    badgeGIS: "थेट जीपीएस",

    offlineBannerText: "⚡ टीएफ.जेएस (TF.js) ऑफलाइन मोड सक्रिय. इंटरनेट कनेक्शनशिवाय मोबाईलनेट + योलो (YOLO) क्लायंट-साइड निदान चालू आहे.",
    switchCloudBtn: "क्लाउड व्हिजनवर स्विच करा",
    footerAbout: "एंटरप्राइज एआय स्मार्ट कृषी आणि पशुधन बुद्धिमत्ता मंच. ग्रामीण आणि शहरी भागात शाश्वत, १००% सेंद्रिय शेतीला सक्षम करत आहे.",
    orgPriorityBadge: "🌱 १००% सेंद्रिय प्राधान्य",
    vetCertBadge: "🩺 पशुवैद्यक प्रमाणित एआय",
    modListTitle: "प्लॅटफॉर्म मॉड्यूल्स",
    helpListTitle: "तातडीचे हेल्पलाईन्स (भारत / जागतिक)",
    accessListTitle: "अ‍ॅक्सेस पोर्टल्स",
    accessListSub: "क्लिनिकल केसेस किंवा जिल्हा अनुदानांचे व्यवस्थापन करण्यासाठी युझर अधिकार बदला:",
    cropStats: [
      { icon: 'fa-bugs', color: 'text-amber-500', title: 'कीड आणि रोग ओळख', desc: 'मावा (Aphids), लष्करी अळी, करपा रोगाचे बीजाणू, लाल कोळी आणि पांढरी माशी ओळखा.' },
      { icon: 'fa-leaf', color: 'text-emerald-500', title: 'सेंद्रिय उपचार प्राधान्य', desc: 'प्रमाणित कडुनिंब तेल अर्क, ट्रायकोडर्मा ड्रेंचिंग आणि जीवामृत तयार करण्याच्या पद्धती.' },
      { icon: 'fa-chart-area', color: 'text-blue-500', title: 'Grad-CAM उष्णता नकाशे', desc: 'अचूक फवारणीसाठी एआय बॉक्सेसद्वारे बाधित पानावरील भाग अधोरेखित केले जातात.' }
    ],
    livestockStats: [
      { icon: 'fa-disease', title: 'त्वचा रोग आणि गाठी', desc: 'लंपी स्किन डिसीज (LSD), गजकर्ण, खरुजेचे कीटक आणि त्वचेचा दाह.' },
      { icon: 'fa-paw', title: 'खूर सडणे (Foot Rot)', desc: 'संसर्गजन्य खूर सडणे, लाळ्या खुरकत (FMD) फोड आणि लंगडेपणा.' },
      { icon: 'fa-head-side-cough', title: 'श्वसन आणि डोळ्यांचे आजार', desc: 'राणीखेत रोगाची लक्षणे, डोळ्यांतून पाणी येणे आणि निमोनियाची चिन्हे.' },
      { icon: 'fa-leaf', title: 'आयुर्वेदिक व हर्बल उपचार', desc: 'हळद-कडुनिंब जखम लेप, कोरफड आणि हर्बल खनिज क्षार आहार.' }
    ],
    sampleTranslations: {
      'aphids-tomato': { crop: 'टोमॅटो (Solanum lycopersicum)', pest: 'हिरवा मावा / अ‍ॅफिड्स (Myzus persicae)' },
      'spider-mites-bean': { crop: 'घेवडा / बीन्स (Phaseolus vulgaris)', pest: 'लाल कोळी / रेड स्पायडर माइट (Tetranychus urticae)' },
      'armyworm-corn': { crop: 'मका (Zea mays)', pest: 'लष्करी अळी (Spodoptera frugiperda)' },
      'whiteflies-cotton': { crop: 'कापूस (Gossypium hirsutum)', pest: 'पांढरी माशी आणि काळा बुरशी (Bemisia tabaci)' },
      'lumpy-skin-cow': { crop: 'गाय / दुभती जनावरे (Bos taurus)', pest: 'लंपी स्किन आजार / गाठदार त्वचा रोग (Lumpy Skin Disease)' },
      'foot-rot-goat': { crop: 'शेळी / बकरी (Capra hircus)', pest: 'संसर्गजन्य खूर कुजणे (Contagious Foot Rot)' },
      'newcastle-poultry': { crop: 'कुक्कुटपालन / पोल्ट्री (Broiler)', pest: 'राणीखेत आजार / न्यूकॅसल डिसीज (Newcastle Disease)' }
    },
    camModalTitleCrop: "थेट फील्ड कॅमेरा फीड",
    camModalDescCrop: "फोन कॅमेरा बाधित पान किंवा खोडावर केंद्रित करा",
    camModalTitleVet: "थेट पशुवैद्यकीय कॅमेरा",
    camModalDescVet: "त्वचेवरील फोड, खूर किंवा डोळ्यांवर कॅमेरा केंद्रित करा",
    camModalSub: "एआय ऑटो-फोकस आणि एक्सपोजर समायोजन सक्रिय",
    camCancel: "रद्द करा",
    camCaptureCrop: "फील्ड स्नॅपशॉट घ्या",
    camCaptureVet: "पशुवैद्यकीय स्नॅपशॉट घ्या",
    errorScanTitle: "एआय स्कॅन त्रुटी",
    errorVetScanTitle: "पशुवैद्यकीय निदान त्रुटी"
  }
};
