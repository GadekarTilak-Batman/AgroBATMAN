export interface SampleImage {
  id: string;
  title: string;
  crop: string;
  pest: string;
  dataUrl: string;
}

// Generate realistic SVG Data URLs for quick user testing
function createSvgDataUrl(svgString: string): string {
  const encoded = encodeURIComponent(svgString);
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

export const SAMPLE_IMAGES: SampleImage[] = [
  {
    id: 'aphids-tomato',
    title: 'Tomato Leaf with Green Aphids',
    crop: 'Tomato (Solanum lycopersicum)',
    pest: 'Green Peach Aphid (Myzus persicae)',
    dataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
        <rect width="800" height="600" fill="#f4f1ea"/>
        <!-- Background Leaf Texture -->
        <path d="M150,550 C200,400 250,200 650,80 C500,250 450,450 150,550 Z" fill="#4a7c36" stroke="#2e531e" stroke-width="4"/>
        <!-- Main Vein -->
        <path d="M150,550 C260,400 380,260 650,80" fill="none" stroke="#87af54" stroke-width="8"/>
        <!-- Side Veins -->
        <path d="M250,430 C300,380 380,390 420,400" fill="none" stroke="#729b43" stroke-width="4"/>
        <path d="M350,310 C400,260 500,280 540,290" fill="none" stroke="#729b43" stroke-width="4"/>
        <path d="M280,390 C250,330 200,320 180,310" fill="none" stroke="#729b43" stroke-width="4"/>
        <path d="M400,240 C360,190 300,180 270,170" fill="none" stroke="#729b43" stroke-width="4"/>

        <!-- Leaf Damage Yellowish Spots -->
        <circle cx="320" cy="350" r="18" fill="#c3be3b" opacity="0.6"/>
        <circle cx="440" cy="270" r="22" fill="#c3be3b" opacity="0.6"/>
        <circle cx="280" cy="280" r="14" fill="#c3be3b" opacity="0.6"/>

        <!-- Clusters of Aphids -->
        <!-- Aphid Cluster 1 -->
        <g transform="translate(320,350)">
          <ellipse cx="0" cy="0" rx="9" ry="13" fill="#8cb32d" stroke="#5d7e17" stroke-width="1.5"/>
          <ellipse cx="5" cy="8" rx="8" ry="11" fill="#7ba322" stroke="#5d7e17" stroke-width="1.5"/>
          <ellipse cx="-7" cy="4" rx="7" ry="10" fill="#9bc336" stroke="#5d7e17" stroke-width="1.5"/>
          <circle cx="2" cy="-8" r="4" fill="#6c911c"/>
          <circle cx="7" cy="0" r="3.5" fill="#6c911c"/>
          <path d="M-5,-10 L-10,-18 M5,-10 L10,-18" stroke="#334411" stroke-width="1"/>
        </g>

        <!-- Aphid Cluster 2 -->
        <g transform="translate(430,260)">
          <ellipse cx="0" cy="0" rx="10" ry="14" fill="#8cb32d" stroke="#5d7e17" stroke-width="1.5"/>
          <ellipse cx="8" cy="-5" rx="7" ry="10" fill="#a4cb3e" stroke="#5d7e17" stroke-width="1.5"/>
          <ellipse cx="-6" cy="7" rx="8" ry="12" fill="#7ba322" stroke="#5d7e17" stroke-width="1.5"/>
          <ellipse cx="10" cy="8" rx="6" ry="9" fill="#9bc336" stroke="#5d7e17" stroke-width="1.5"/>
        </g>

        <!-- Winged Aphid -->
        <g transform="translate(370,200) rotate(-25)">
          <ellipse cx="0" cy="0" rx="6" ry="12" fill="#443311"/>
          <path d="M0,-2 Q25,-15 35,0 Q20,10 0,2" fill="rgba(255,255,255,0.7)" stroke="#aaa" stroke-width="1"/>
          <path d="M0,-2 Q-25,-15 -35,0 Q-20,10 0,2" fill="rgba(255,255,255,0.7)" stroke="#aaa" stroke-width="1"/>
        </g>

        <!-- Label Overlay -->
        <rect x="30" y="30" width="360" height="70" rx="10" fill="rgba(255,255,255,0.9)" stroke="#ddd" stroke-width="1"/>
        <text x="50" y="60" font-family="sans-serif" font-weight="bold" font-size="20" fill="#2d4a1e">Tomato Leaf (Pest Sample)</text>
        <text x="50" y="85" font-family="sans-serif" font-size="14" fill="#666">Green Peach Aphids (Myzus persicae)</text>
      </svg>
    `)
  },
  {
    id: 'spider-mites-bean',
    title: 'Bean Leaf with Spider Mites & Webbing',
    crop: 'Common Bean (Phaseolus vulgaris)',
    pest: 'Two-Spotted Spider Mite (Tetranychus urticae)',
    dataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
        <rect width="800" height="600" fill="#f4f1ea"/>
        <!-- Main Leaf -->
        <path d="M400,50 C600,150 720,380 400,550 C80,380 200,150 400,50 Z" fill="#638c38" stroke="#37541a" stroke-width="4"/>
        <path d="M400,50 L400,550" stroke="#9bbd60" stroke-width="7"/>
        <path d="M400,200 L250,140 M400,200 L550,140 M400,350 L200,300 M400,350 L600,300" stroke="#87ab4c" stroke-width="4"/>

        <!-- Stippling / Chlorotic Spotting Damage -->
        <g fill="#d8d363" opacity="0.85">
          <circle cx="350" cy="220" r="3"/><circle cx="360" cy="210" r="2.5"/><circle cx="370" cy="230" r="4"/>
          <circle cx="420" cy="200" r="3"/><circle cx="440" cy="220" r="2"/><circle cx="430" cy="240" r="3.5"/>
          <circle cx="310" cy="300" r="4"/><circle cx="330" cy="280" r="3"/><circle cx="300" cy="320" r="2.5"/>
          <circle cx="480" cy="310" r="3.5"/><circle cx="500" cy="290" r="4"/><circle cx="470" cy="330" r="3"/>
          <circle cx="380" cy="350" r="4"/><circle cx="410" cy="360" r="3"/><circle cx="390" cy="380" r="4"/>
        </g>

        <!-- Webbing lines -->
        <path d="M320,180 Q400,210 480,180 Q420,250 320,180" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.7)" stroke-width="1.5"/>
        <path d="M280,280 Q400,320 520,280 Q400,370 280,280" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.6)" stroke-width="1.5"/>

        <!-- Tiny Spider Mites -->
        <g fill="#c84b23">
          <ellipse cx="360" cy="210" rx="4" ry="5"/>
          <ellipse cx="430" cy="220" rx="3.5" ry="4.5"/>
          <ellipse cx="390" cy="240" rx="4" ry="5"/>
          <ellipse cx="320" cy="290" rx="4.5" ry="5.5"/>
          <ellipse cx="480" cy="300" rx="4" ry="5"/>
          <ellipse cx="400" cy="330" rx="3.5" ry="4.5"/>
        </g>

        <!-- Label Overlay -->
        <rect x="30" y="30" width="380" height="70" rx="10" fill="rgba(255,255,255,0.9)" stroke="#ddd" stroke-width="1"/>
        <text x="50" y="60" font-family="sans-serif" font-weight="bold" font-size="20" fill="#2d4a1e">Bean Leaf (Pest Sample)</text>
        <text x="50" y="85" font-family="sans-serif" font-size="14" fill="#666">Two-Spotted Spider Mites &amp; Silk Webbing</text>
      </svg>
    `)
  },
  {
    id: 'armyworm-corn',
    title: 'Corn Leaf with Fall Armyworm Damage',
    crop: 'Corn / Maize (Zea mays)',
    pest: 'Fall Armyworm Caterpillar (Spodoptera frugiperda)',
    dataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
        <rect width="800" height="600" fill="#f4f1ea"/>
        <!-- Long Corn Leaf -->
        <path d="M50,100 C200,120 650,200 750,500 C600,450 180,300 50,100 Z" fill="#588b32" stroke="#36581d" stroke-width="4"/>
        <path d="M50,100 C200,120 650,200 750,500" fill="none" stroke="#8cb54e" stroke-width="6"/>

        <!-- Chewed Holes / Ragged Damage -->
        <path d="M300,180 Q340,160 380,200 Q350,230 300,180 Z" fill="#f4f1ea" stroke="#36581d" stroke-width="3"/>
        <path d="M420,240 Q470,210 500,260 Q450,290 420,240 Z" fill="#f4f1ea" stroke="#36581d" stroke-width="3"/>
        <path d="M220,150 Q250,130 280,160 Q240,180 220,150 Z" fill="#f4f1ea" stroke="#36581d" stroke-width="3"/>

        <!-- Brown Frass / Excrement -->
        <circle cx="310" cy="195" r="3" fill="#543719"/>
        <circle cx="330" cy="205" r="4" fill="#422910"/>
        <circle cx="440" cy="255" r="3.5" fill="#543719"/>

        <!-- Armyworm Caterpillar -->
        <g transform="translate(360,220) rotate(15)">
          <!-- Caterpillar Segments -->
          <ellipse cx="-40" cy="0" rx="10" ry="8" fill="#6d5334" stroke="#2e2213" stroke-width="1.5"/>
          <ellipse cx="-25" cy="-2" rx="11" ry="9" fill="#886944" stroke="#2e2213" stroke-width="1.5"/>
          <ellipse cx="-10" cy="-3" rx="11" ry="9" fill="#6d5334" stroke="#2e2213" stroke-width="1.5"/>
          <ellipse cx="5" cy="-2" rx="11" ry="9" fill="#886944" stroke="#2e2213" stroke-width="1.5"/>
          <ellipse cx="20" cy="0" rx="10" ry="8" fill="#6d5334" stroke="#2e2213" stroke-width="1.5"/>
          <circle cx="32" cy="1" r="7" fill="#3a2711"/>
          <!-- Dorsal Stripe -->
          <path d="M-48,-5 C-20,-8 10,-5 28,-3" stroke="#f0cf85" stroke-width="2" fill="none"/>
        </g>

        <!-- Label Overlay -->
        <rect x="30" y="30" width="390" height="70" rx="10" fill="rgba(255,255,255,0.9)" stroke="#ddd" stroke-width="1"/>
        <text x="50" y="60" font-family="sans-serif" font-weight="bold" font-size="20" fill="#2d4a1e">Corn Leaf (Pest Sample)</text>
        <text x="50" y="85" font-family="sans-serif" font-size="14" fill="#666">Fall Armyworm (Spodoptera frugiperda)</text>
      </svg>
    `)
  },
  {
    id: 'whiteflies-cotton',
    title: 'Cotton Leaf with Whiteflies & Sooty Mold',
    crop: 'Cotton (Gossypium hirsutum)',
    pest: 'Silverleaf Whitefly (Bemisia tabaci)',
    dataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
        <rect width="800" height="600" fill="#f4f1ea"/>
        <!-- Lobed Cotton Leaf -->
        <path d="M400,500 L320,380 C200,420 100,320 150,220 C220,240 280,200 320,100 C370,180 430,180 480,100 C520,200 580,240 650,220 C700,320 600,420 480,380 Z" fill="#4d7831" stroke="#2e4a1d" stroke-width="4"/>

        <!-- Black Sooty Mold Patches -->
        <path d="M220,260 Q300,280 340,350 Q260,360 220,260 Z" fill="#282622" opacity="0.6"/>
        <path d="M460,280 Q520,290 560,350 Q480,370 460,280 Z" fill="#282622" opacity="0.6"/>

        <!-- Tiny Whiteflies (Adults) -->
        <g fill="#ffffff" stroke="#dddddd" stroke-width="0.5">
          <!-- Whitefly 1 -->
          <g transform="translate(300,250)">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#f8f8f8"/>
            <path d="M0,-2 L6,3 L-2,4 Z"/><path d="M0,-2 L-6,3 L2,4 Z"/>
          </g>
          <!-- Whitefly 2 -->
          <g transform="translate(330,280) rotate(20)">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#f8f8f8"/>
            <path d="M0,-2 L6,3 L-2,4 Z"/><path d="M0,-2 L-6,3 L2,4 Z"/>
          </g>
          <!-- Whitefly 3 -->
          <g transform="translate(480,260) rotate(-15)">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#f8f8f8"/>
            <path d="M0,-2 L6,3 L-2,4 Z"/><path d="M0,-2 L-6,3 L2,4 Z"/>
          </g>
          <!-- Whitefly 4 -->
          <g transform="translate(520,310) rotate(45)">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#f8f8f8"/>
            <path d="M0,-2 L6,3 L-2,4 Z"/><path d="M0,-2 L-6,3 L2,4 Z"/>
          </g>
          <!-- Whitefly 5 -->
          <g transform="translate(410,220)">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#f8f8f8"/>
            <path d="M0,-2 L6,3 L-2,4 Z"/><path d="M0,-2 L-6,3 L2,4 Z"/>
          </g>
        </g>

        <!-- Label Overlay -->
        <rect x="30" y="30" width="410" height="70" rx="10" fill="rgba(255,255,255,0.9)" stroke="#ddd" stroke-width="1"/>
        <text x="50" y="60" font-family="sans-serif" font-weight="bold" font-size="20" fill="#2d4a1e">Cotton Leaf (Pest Sample)</text>
        <text x="50" y="85" font-family="sans-serif" font-size="14" fill="#666">Silverleaf Whiteflies (Bemisia tabaci)</text>
      </svg>
    `)
  },
  {
    id: 'lumpy-skin-cow',
    title: 'Cattle with Lumpy Skin Lesions',
    crop: 'Dairy Cattle / Cow (Bos taurus)',
    pest: 'Lumpy Skin Disease Virus (Capripoxvirus)',
    dataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
        <rect width="800" height="600" fill="#eae3d2"/>
        <!-- Cow Body Outline -->
        <path d="M200,380 C180,300 220,220 300,200 C450,180 580,220 620,350 C630,420 580,480 480,480 L480,550 L440,550 L440,480 L320,480 L320,550 L280,550 L280,480 C230,480 210,430 200,380 Z" fill="#b88655" stroke="#6e4822" stroke-width="4"/>
        <!-- Cow Head -->
        <ellipse cx="180" cy="240" rx="50" ry="40" fill="#b88655" stroke="#6e4822" stroke-width="4"/>
        <circle cx="165" cy="230" r="6" fill="#111"/>
        <!-- Ear & Horn -->
        <ellipse cx="210" cy="210" rx="15" ry="25" fill="#a07244" transform="rotate(30 210 210)"/>
        <path d="M185,200 Q195,160 175,140" fill="none" stroke="#e0d6c3" stroke-width="8" stroke-linecap="round"/>

        <!-- Lumpy Skin Nodules / Lesions -->
        <g fill="#8f572a" stroke="#d94848" stroke-width="2">
          <circle cx="340" cy="270" r="14"/><circle cx="380" cy="250" r="16"/><circle cx="430" cy="280" r="18"/>
          <circle cx="350" cy="330" r="15"/><circle cx="410" cy="340" r="20"/><circle cx="480" cy="310" r="16"/>
          <circle cx="530" cy="280" r="14"/><circle cx="550" cy="350" r="18"/><circle cx="310" cy="380" r="15"/>
          <circle cx="460" cy="390" r="17"/><circle cx="510" cy="420" r="15"/><circle cx="390" cy="410" r="16"/>
        </g>
        <g fill="#e3ab78" opacity="0.6">
          <circle cx="340" cy="270" r="6"/><circle cx="380" cy="250" r="7"/><circle cx="430" cy="280" r="8"/>
          <circle cx="410" cy="340" r="9"/><circle cx="480" cy="310" r="7"/><circle cx="550" cy="350" r="8"/>
        </g>

        <!-- Label Overlay -->
        <rect x="30" y="30" width="430" height="70" rx="10" fill="rgba(255,255,255,0.92)" stroke="#ddd" stroke-width="1"/>
        <text x="50" y="60" font-family="sans-serif" font-weight="bold" font-size="20" fill="#7a3b10">Livestock Sample (Cattle)</text>
        <text x="50" y="85" font-family="sans-serif" font-size="14" fill="#555">Lumpy Skin Disease (Skin Nodules &amp; Fever Symptoms)</text>
      </svg>
    `)
  },
  {
    id: 'foot-rot-goat',
    title: 'Goat Hoof with Foot Rot Infection',
    crop: 'Goat / Caprine (Capra hircus)',
    pest: 'Contagious Foot Rot (Dichelobacter nodosus)',
    dataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
        <rect width="800" height="600" fill="#ece9de"/>
        <!-- Goat Leg & Hoof -->
        <path d="M350,100 L450,100 L440,350 L470,480 L460,540 L340,540 L330,480 L360,350 Z" fill="#9c8e7e" stroke="#52483d" stroke-width="4"/>
        <!-- Split Hoof Claws -->
        <path d="M340,540 C340,580 380,580 395,540 Z" fill="#2d2b28" stroke="#111" stroke-width="3"/>
        <path d="M405,540 C420,580 460,580 460,540 Z" fill="#2d2b28" stroke="#111" stroke-width="3"/>
        
        <!-- Red Inflammation / Rot between Claws -->
        <ellipse cx="400" cy="530" rx="20" ry="25" fill="#d93838" opacity="0.85"/>
        <circle cx="400" cy="535" r="12" fill="#ffeb3b" opacity="0.7"/>
        <path d="M380,510 Q400,490 420,510" stroke="#b71c1c" stroke-width="6" fill="none"/>

        <!-- Label Overlay -->
        <rect x="30" y="30" width="410" height="70" rx="10" fill="rgba(255,255,255,0.92)" stroke="#ddd" stroke-width="1"/>
        <text x="50" y="60" font-family="sans-serif" font-weight="bold" font-size="20" fill="#7a3b10">Livestock Sample (Goat)</text>
        <text x="50" y="85" font-family="sans-serif" font-size="14" fill="#555">Contagious Foot Rot (Hoof Inflammation &amp; Lameness)</text>
      </svg>
    `)
  },
  {
    id: 'newcastle-poultry',
    title: 'Poultry with Newcastle Respiratory Symptoms',
    crop: 'Poultry / Chicken (Gallus gallus domesticus)',
    pest: 'Newcastle Disease Virus (Paramyxovirus)',
    dataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
        <rect width="800" height="600" fill="#f0ebd8"/>
        <!-- Chicken Body -->
        <ellipse cx="420" cy="380" rx="140" ry="110" fill="#d47a31" stroke="#874714" stroke-width="4"/>
        <!-- Drooping Wing -->
        <path d="M350,350 C380,450 480,470 520,380 Z" fill="#b56220" stroke="#874714" stroke-width="3"/>
        <!-- Neck & Head (twisted/droopy posture) -->
        <path d="M310,330 C260,280 250,200 280,160 C310,130 360,160 370,220 C380,280 350,330 310,330 Z" fill="#d47a31" stroke="#874714" stroke-width="4"/>
        <!-- Comb & Wattle (cyanotic/purplish tinge) -->
        <path d="M265,150 C250,120 280,110 290,130 C300,105 320,110 320,135 Z" fill="#a8324e" stroke="#5e1425" stroke-width="2"/>
        <ellipse cx="270" cy="180" rx="10" ry="15" fill="#a8324e"/>
        <!-- Eye (cloudy / discharge) -->
        <circle cx="290" cy="160" r="8" fill="#444"/>
        <circle cx="290" cy="160" r="5" fill="#88c8d8" opacity="0.8"/>
        <!-- Beak open (respiratory gasp) -->
        <polygon points="250,165 220,160 245,175" fill="#e0a02e" stroke="#8c6014" stroke-width="2"/>
        <polygon points="245,178 225,185 250,185" fill="#e0a02e" stroke="#8c6014" stroke-width="2"/>

        <!-- Label Overlay -->
        <rect x="30" y="30" width="440" height="70" rx="10" fill="rgba(255,255,255,0.92)" stroke="#ddd" stroke-width="1"/>
        <text x="50" y="60" font-family="sans-serif" font-weight="bold" font-size="20" fill="#7a3b10">Livestock Sample (Poultry)</text>
        <text x="50" y="85" font-family="sans-serif" font-size="14" fill="#555">Newcastle Disease (Drooping Wings &amp; Respiratory Gasping)</text>
      </svg>
    `)
  }
];

export const CROP_SAMPLES = SAMPLE_IMAGES.filter(s => ['aphids-tomato', 'spider-mites-bean', 'armyworm-corn', 'whiteflies-cotton'].includes(s.id));
export const LIVESTOCK_SAMPLES = SAMPLE_IMAGES.filter(s => ['lumpy-skin-cow', 'foot-rot-goat', 'newcastle-poultry'].includes(s.id));

