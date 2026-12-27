/**
 * ÖZ MURAT ALÜMİNYUM — Merkezi Ürün & 3D Model Kataloğu (PVC + Çelik + Cam Balkon)
 *
 * Kendi 3D modellerinizi (.glb, .gltf, .obj, .stl) eklemek için:
 * 1. Model dosyasını `models/` klasörünün içine kopyalayın.
 * 2. İlgili ürünün `modelFile` alanına dosya adını yazın (örn: "celik-kapi.glb").
 */

export const PVC_FOILS = {
  anthracite: {
    id: 'anthracite',
    name: 'Antrasit Gri (RAL 7016)',
    hex: '#2D343D',
    roughness: 0.45,
    metalness: 0.12,
    woodGrain: false
  },
  white: {
    id: 'white',
    name: 'Saf Beyaz (RAL 9016)',
    hex: '#F4F5F7',
    roughness: 0.3,
    metalness: 0.04,
    woodGrain: false
  },
  'golden-oak': {
    id: 'golden-oak',
    name: 'Altın Meşe',
    hex: '#B37840',
    roughness: 0.58,
    metalness: 0.04,
    woodGrain: true,
    grainDark: '#7C4B1E'
  },
  'dark-walnut': {
    id: 'dark-walnut',
    name: 'Koyu Ceviz',
    hex: '#4C3325',
    roughness: 0.6,
    metalness: 0.04,
    woodGrain: true,
    grainDark: '#2B1B12'
  },
  'matte-black': {
    id: 'matte-black',
    name: 'Mat Siyah (RAL 9005)',
    hex: '#191C20',
    roughness: 0.52,
    metalness: 0.25,
    woodGrain: false
  },
  'brushed-steel': {
    id: 'brushed-steel',
    name: 'Eloksal / Fırçalanmış Çelik',
    hex: '#7A838E',
    roughness: 0.32,
    metalness: 0.72,
    woodGrain: false
  }
};

export const PVC_PRODUCTS = [
  {
    id: 'ozmurat-82-md',
    name: 'Öz Murat 82 MD PVC Pencere',
    series: '82 MM PVC • 7 ODACIK',
    category: 'PVC Pencere',
    badge: 'PVC Pencere',
    tagline: '7 odacıklı uPVC kasa ve 3’lü conta ile yüksek ısı ve ses yalıtımı.',
    description:
      'Kendi atölyemizdeki imalat süreçlerinde Pimapen, Akpa ve ASAŞ gibi sektörün öncü markalarının orijinal profillerini kullanarak ürettiğimiz 82 mm, 7 odacıklı, çift açılımlı PVC pencere sistemi.',
    modelFile: null,
    proceduralType: 'casement-window',
    defaultFoil: 'anthracite',
    availableFoils: ['anthracite', 'white', 'golden-oak', 'dark-walnut'],
    specs: {
      widthMm: '82 mm',
      chambers: '7 Odacık uPVC',
      uValue: '0.76 W/m²K',
      acousticDb: '46 dB',
      glassType: '4+16+4+16+4 Üçlü Isıcam',
      gaskets: '3’lü EPDM Conta',
      reinforcement: '2.0 mm Galvaniz Çelik',
      energyClass: 'A+++'
    },
    features: [
      'Orta EPDM conta ile yüksek rüzgar ve su sızdırmazlığı',
      '2.0 mm kapalı kutu galvaniz çelik takviye profili',
      'Çift açılım (vasistas + tam açılım) güvenlikli ispanyolet'
    ],
    estimatedBasePricePerSqm: 4850
  },
  {
    id: 'aluminyum-kapi-pencere',
    name: 'Alüminyum Kapı & Pencere İmalatı',
    series: 'ISIKIRIMLI ALÜMİNYUM • İMALATTAN HALKA',
    category: 'Alüminyum İmalat',
    badge: 'Alüminyum İmalat',
    tagline: 'Aracısız kendi atölyemizden Akpa ve ASAŞ profilleriyle özel ölçü üretim.',
    description:
      'Kendi atölyemizdeki imalat süreçlerinde Akpa ve ASAŞ gibi sektörün öncü markalarının orijinal alüminyum profillerini kullanarak ısı yalıtımlı kapı, pencere ve mağaza vitrini üretiyoruz.',
    modelFile: null,
    proceduralType: 'aluminum-window',
    defaultFoil: 'anthracite',
    availableFoils: ['anthracite', 'matte-black', 'brushed-steel', 'white'],
    specs: {
      widthMm: '65 mm Isı Yalıtımlı',
      chambers: 'Poliamid Bariyer',
      uValue: '1.15 W/m²K',
      acousticDb: '43 dB',
      glassType: '24/32 mm Çift veya Üçlü Cam',
      gaskets: 'EPDM İzolasyon',
      reinforcement: 'Ekstrüzyon Alüminyum',
      energyClass: 'İmalattan Halka'
    },
    features: [
      'Aracısız kendi atölyemizde projeye özel ölçüde imalat',
      'Akpa & ASAŞ orijinal ısı yalıtımlı alüminyum profil seçenekleri',
      'Elektrostatik toz boya ve eloksal yüzey dayanımı'
    ],
    estimatedBasePricePerSqm: 6400
  },
  {
    id: 'dusakabin-temperli',
    name: 'Özel Ölçü Temperli Duşakabin',
    series: 'DUŞAKABİN • 6–8 MM TEMPERLİ CAM',
    category: 'Duşakabin',
    badge: 'Duşakabin',
    tagline: 'Siyah, krom veya antrasit alüminyum profilli, kendi atölyemizden özel imalat.',
    description:
      'Banyo ölçülerinize birebir uygun olarak kendi atölyemizde üretilen; su sızdırmaz mıknatıslı fitilli, paslanmaz rulmanlı ve 6–8 mm temperli emniyet camlı duşakabin sistemleri.',
    modelFile: null,
    proceduralType: 'shower-cabin',
    defaultFoil: 'matte-black',
    availableFoils: ['matte-black', 'brushed-steel', 'anthracite', 'white'],
    specs: {
      widthMm: 'Alüminyum Profil',
      chambers: 'Sürgülü / Menteşeli',
      uValue: 'Su Sızdırmaz',
      acousticDb: 'Sessiz Rulman',
      glassType: '6 / 8 mm Temperli Cam',
      gaskets: 'Mıknatıslı Suluk Fitil',
      reinforcement: 'Paslanmaz Çelik Rulman',
      energyClass: 'Özel Ölçü'
    },
    features: [
      'İmalattan halka doğrudan banyo ölçüsüne göre üretim',
      'Şeffaf, füme veya kumlamalı temperli cam alternatifleri',
      'Kolay temizlenen leke tutmaz profil ve aksesuarlar'
    ],
    estimatedBasePricePerSqm: 3900
  },
  {
    id: 'celik-kapi-monoblok',
    name: 'ArmourCore Monoblok Çelik Kapı',
    series: 'ÇELİK KAPI • 1.5 MM DKP GÖVDE',
    category: 'Çelik Kapı & Doğrama',
    badge: 'Çelik Kapı',
    tagline: 'Kaya yünü dolgulu monoblok çelik kasa ve 14 noktalı merkezi kilit.',
    description:
      'Daire ve villa girişleri için 1.5 mm DKP çelik sac gövdeli, içeriden çelik takviye omurgalı, ses/ısı yalıtımlı taş yünü dolgulu yüksek güvenlikli çelik kapı.',
    modelFile: null,
    proceduralType: 'steel-door',
    defaultFoil: 'dark-walnut',
    availableFoils: ['dark-walnut', 'matte-black', 'anthracite', 'golden-oak'],
    specs: {
      widthMm: '110 mm Kasa',
      chambers: 'Çelik + Kaya Yünü',
      uValue: '1.10 W/m²K',
      acousticDb: '42 dB',
      glassType: 'Opsiyonel Zırhlı Lamine',
      gaskets: 'Çift Çelik Kasa Contası',
      reinforcement: '1.5 mm Monoblok DKP Sac',
      energyClass: 'RC3 Güvenlik'
    },
    features: [
      '14 noktalı merkezi kancalı kilit ve çelik rozet koruması',
      '50 kg/m³ yoğunluklu taş yünü ısı ve ses dolgusu',
      'Dış ortama dayanıklı kompakt laminat / doğal ahşap kaplama'
    ],
    estimatedBasePricePerSqm: 10800
  },
  {
    id: 'vitroslide-170-hs',
    name: 'VitroSlide 170 Hebeschiebe Sürme',
    series: '170 MM PVC • KALDIR-SÜR',
    category: 'Sürme & Balkon',
    badge: 'PVC Sürme',
    tagline: 'Geniş teras ve bahçe çıkışları için bariyersiz eşikli kaldır-sür sistem.',
    description:
      '400 kg kanat taşıma kapasitesi, alüminyum termal eşik rayı ve çelik destek profiliyle geniş açıklıklarda zahmetsiz açılım sağlayan panoramik PVC sürme kapı.',
    modelFile: null,
    proceduralType: 'sliding-door',
    defaultFoil: 'anthracite',
    availableFoils: ['anthracite', 'white', 'golden-oak', 'matte-black'],
    specs: {
      widthMm: '170 mm',
      chambers: '6 Odacık uPVC',
      uValue: '0.84 W/m²K',
      acousticDb: '43 dB',
      glassType: '44 mm Temperli Konfor Cam',
      gaskets: 'Çift Kademeli TPE Conta',
      reinforcement: '2.5 mm Kapalı Çelik Sac',
      energyClass: 'A++'
    },
    features: [
      'Engelsiz alüminyum eşik ile kesintisiz geçiş',
      'Yavaşlatıcılı (Soft-Close) sürgü mekanizması',
      'Geniş cam açıklıklarda yüksek statik mukavemet'
    ],
    estimatedBasePricePerSqm: 7900
  },
  {
    id: 'celik-dograma-cephe',
    name: 'Steeline İnce Profil Çelik Doğrama',
    series: 'ÇELİK DOĞRAMA • LOFT & CEPHE',
    category: 'Çelik Kapı & Doğrama',
    badge: 'Çelik Doğrama',
    tagline: 'Mimari ofis bölmeleri ve vitrinler için ince kesitli çelik doğrama.',
    description:
      'İnce çerçeve profiliyle maksimum gün ışığı sağlayan, elektrostatik fırın boyalı, yüksek taşıma kapasiteli çelik doğrama kapı ve bölme duvar sistemi.',
    modelFile: null,
    proceduralType: 'steel-partition',
    defaultFoil: 'matte-black',
    availableFoils: ['matte-black', 'brushed-steel', 'anthracite'],
    specs: {
      widthMm: '50 mm İnce Kesit',
      chambers: 'Isı Bariyerli Çelik',
      uValue: '1.35 W/m²K',
      acousticDb: '41 dB',
      glassType: '10 mm Temperli / Akustik Lamine',
      gaskets: 'EPDM Cam Fitili',
      reinforcement: '2.0 mm Soğuk Çekme Çelik',
      energyClass: 'Yangın / Statik'
    },
    features: [
      'Alüminyumdan 3 kat yüksek elastikiyet modülü ile ince profil',
      'İç mekan loft bölme ve dış cephe giriş kapısı uygulamaları',
      'Elektrostatik toz boya ile çizilmeye karşı yüksek direnç'
    ],
    estimatedBasePricePerSqm: 8600
  },
  {
    id: 'cam-balkon-katlanir',
    name: 'VitroFold Isıcamlı Katlanır Cam Balkon',
    series: 'CAM BALKON • KATLANIR SİSTEM',
    category: 'Sürme & Balkon',
    badge: 'Cam Balkon',
    tagline: 'Dört mevsim balkon kullanımı için ısıcamlı ve alüminyum raylı sistem.',
    description:
      'Paslanmaz çelik rulmanlı taşıyıcı tekerlekleri ve ara EPDM fitilleri ile rüzgar, yağmur ve soğuğa karşı tam sızdırmazlık sunan katlanır cam balkon.',
    modelFile: null,
    proceduralType: 'glass-balcony',
    defaultFoil: 'anthracite',
    availableFoils: ['anthracite', 'brushed-steel', 'matte-black', 'white'],
    specs: {
      widthMm: '42 mm Ray',
      chambers: 'Alüminyum + Çelik Rulman',
      uValue: '1.60 W/m²K',
      acousticDb: '36 dB',
      glassType: '4+12+4 Temperli Isıcam',
      gaskets: 'Manyetik + Kıl Fitil',
      reinforcement: 'Paslanmaz Çelik Rulman',
      energyClass: '4 Mevsim'
    },
    features: [
      'Tam katlanarak balkonun %95’ini açık kullanıma bırakır',
      'Paslanmaz 4 tekerlekli taşıyıcı araba sistemi',
      'Çocuk emniyet kilidi ve gizli su tahliye kanalı'
    ],
    estimatedBasePricePerSqm: 4400
  },
  {
    id: 'aerobox-76-panjur',
    name: 'AeroBox 76 Motorlu Panjurlu PVC Pencere',
    series: '76 MM PVC • MONOBLOK PANJUR',
    category: 'PVC Pencere',
    badge: 'Panjurlu PVC',
    tagline: 'Kasa üstü gizli yalıtımlı kutulu, motorlu alüminyum panjur sistemi.',
    description:
      'Pencere doğramasıyla tam uyumlu monoblok kutusu sayesinde ekstra ısı köprüsü oluşturmayan, uzaktan kumandalı ve yüksek güvenlikli panjurlu PVC pencere.',
    modelFile: null,
    proceduralType: 'shutter-window',
    defaultFoil: 'white',
    availableFoils: ['white', 'anthracite', 'golden-oak'],
    specs: {
      widthMm: '76 mm',
      chambers: '6 Odacık uPVC',
      uValue: '0.92 W/m²K',
      acousticDb: '42 dB',
      glassType: '24/36 mm Isıcam Sinerji',
      gaskets: 'EPDM Conta',
      reinforcement: '1.8 mm Galvaniz Çelik',
      energyClass: 'A+'
    },
    features: [
      'Poliüretan dolgulu sessiz alüminyum panjur lamelleri',
      'Butonlu veya akıllı ev uyumlu tüp motor',
      'İçeriden kolay açılabilen servis kapağı'
    ],
    estimatedBasePricePerSqm: 6150
  },
  {
    id: 'termocore-82-kesit',
    name: 'TermoCore 82 PVC + Çelik Profil Kesiti',
    series: 'MÜHENDİSLİK • PVC + ÇELİK KESİT',
    category: 'Profil & Kesit',
    badge: 'Profil Kesiti',
    tagline: '7 PVC odacığı, galvaniz çelik destek sacı ve 3’lü contayı 3D inceleyin.',
    description:
      'Bir PVC pencere profilinin içindeki ısı odacıklarını, statik yükü taşıyan galvaniz çelik sacı ve üçlü cam kesitini patlatılmış 3D görünümde yakından görün.',
    modelFile: null,
    proceduralType: 'profile-section',
    defaultFoil: 'white',
    availableFoils: ['white', 'anthracite', 'golden-oak'],
    specs: {
      widthMm: '82 mm',
      chambers: '7 Odacık + U-Çelik',
      uValue: '0.94 W/m²K (Uf)',
      acousticDb: '47 dB Potansiyel',
      glassType: '52 mm Cam Yuvası',
      gaskets: '3’lü EPDM Conta',
      reinforcement: '2.0 mm Galvaniz Çelik',
      energyClass: 'A+++'
    },
    features: [
      'EN 12608 A sınıfı 3.0 mm dış et kalınlığı',
      'Korozyona dirençli sıcak daldırma galvaniz çelik iç takviye',
      '3’lü conta kanalı ile donanım koruma odacığı'
    ],
    estimatedBasePricePerSqm: 4100
  }
];

export function getProductById(id) {
  return PVC_PRODUCTS.find((p) => p.id === id) || PVC_PRODUCTS[0];
}

export function getCategories() {
  return ['Tümü', ...new Set(PVC_PRODUCTS.map((p) => p.category))];
}

/**
 * Sade teknik mimari SVG önizlemesi (açık stüdyo zemini üzerinde).
 */
export function renderProductThumbnailSVG(product, foilId) {
  const foil = PVC_FOILS[foilId || product.defaultFoil] || PVC_FOILS.anthracite;
  const frameColor = foil.hex;
  const stroke = foil.id === 'white' ? '#CBD5E1' : '#111827';

  const svgs = {
    'aluminum-window': `
      <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
        <rect x="34" y="18" width="172" height="144" rx="2" fill="${frameColor}" stroke="${stroke}" stroke-width="1.6"/>
        <rect x="42" y="26" width="52" height="128" fill="#DCEAF5" stroke="#94A3B8"/>
        <rect x="100" y="26" width="46" height="128" fill="#CFE2F2" stroke="#94A3B8"/>
        <rect x="152" y="26" width="46" height="128" fill="#DCEAF5" stroke="#94A3B8"/>
        <rect x="139" y="82" width="4" height="16" rx="1" fill="#CBD5E1"/>
      </svg>`,
    'shower-cabin': `
      <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
        <rect x="46" y="146" width="148" height="14" rx="2" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.4"/>
        <rect x="52" y="22" width="136" height="124" fill="none" stroke="${frameColor}" stroke-width="4"/>
        <rect x="54" y="24" width="66" height="120" fill="#DCEAF5" fill-opacity="0.78" stroke="#94A3B8"/>
        <rect x="116" y="24" width="70" height="120" fill="#CFE2F2" fill-opacity="0.78" stroke="${frameColor}" stroke-width="2.5"/>
        <circle cx="126" cy="84" r="3.5" fill="#94A3B8"/>
      </svg>`,
    'casement-window': `
      <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
        <rect x="44" y="18" width="152" height="144" rx="3" fill="${frameColor}" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="54" y="28" width="62" height="124" fill="#DCEAF5" stroke="#94A3B8" stroke-width="1"/>
        <rect x="124" y="28" width="62" height="124" fill="#DCEAF5" stroke="#94A3B8" stroke-width="1"/>
        <rect x="115" y="20" width="10" height="140" fill="${frameColor}" stroke="${stroke}" stroke-width="1"/>
        <path d="M54 28 L116 90 L54 152" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
        <path d="M124 152 L155 28 L186 152" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
        <rect x="108" y="82" width="4" height="16" rx="1.5" fill="#94A3B8"/>
        <rect x="128" y="82" width="4" height="16" rx="1.5" fill="#94A3B8"/>
      </svg>`,
    'steel-door': `
      <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
        <rect x="72" y="12" width="96" height="156" rx="2" fill="#1F2937" stroke="#111827" stroke-width="2"/>
        <rect x="81" y="20" width="78" height="140" fill="${frameColor}" stroke="#0F172A" stroke-width="1.2"/>
        <rect x="96" y="34" width="14" height="112" fill="#C7D9E8" stroke="#64748B" stroke-width="1"/>
        <line x1="84" y1="58" x2="156" y2="58" stroke="#94A3B8" stroke-width="1.4"/>
        <line x1="84" y1="90" x2="156" y2="90" stroke="#94A3B8" stroke-width="1.4"/>
        <line x1="84" y1="122" x2="156" y2="122" stroke="#94A3B8" stroke-width="1.4"/>
        <rect x="144" y="42" width="5" height="92" rx="2" fill="#CBD5E1"/>
      </svg>`,
    'sliding-door': `
      <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
        <rect x="20" y="24" width="200" height="132" rx="3" fill="${frameColor}" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="30" y="34" width="88" height="112" fill="#DCEAF5" stroke="#94A3B8"/>
        <rect x="114" y="32" width="96" height="116" fill="#CFE2F2" stroke="${frameColor}" stroke-width="6"/>
        <path d="M142 90 H182 M175 85 L182 90 L175 95" stroke="#1E4D7B" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <rect x="119" y="76" width="4" height="28" rx="1.5" fill="#94A3B8"/>
      </svg>`,
    'steel-partition': `
      <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
        <rect x="30" y="20" width="180" height="140" fill="none" stroke="${frameColor}" stroke-width="6"/>
        <rect x="33" y="23" width="174" height="134" fill="#DCEAF5" fill-opacity="0.7"/>
        <line x1="90" y1="22" x2="90" y2="158" stroke="${frameColor}" stroke-width="4"/>
        <line x1="150" y1="22" x2="150" y2="158" stroke="${frameColor}" stroke-width="4"/>
        <line x1="32" y1="68" x2="208" y2="68" stroke="${frameColor}" stroke-width="3.5"/>
        <line x1="32" y1="114" x2="208" y2="114" stroke="${frameColor}" stroke-width="3.5"/>
        <rect x="142" y="84" width="3.5" height="20" rx="1" fill="#CBD5E1"/>
      </svg>`,
    'glass-balcony': `
      <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
        <rect x="24" y="24" width="192" height="10" fill="${frameColor}" stroke="${stroke}"/>
        <rect x="24" y="146" width="192" height="10" fill="${frameColor}" stroke="${stroke}"/>
        <rect x="30" y="34" width="42" height="112" fill="#DCEAF5" stroke="#64748B" stroke-width="1.2"/>
        <rect x="75" y="34" width="42" height="112" fill="#CFE2F2" stroke="#64748B" stroke-width="1.2"/>
        <rect x="120" y="34" width="42" height="112" fill="#DCEAF5" stroke="#64748B" stroke-width="1.2"/>
        <polygon points="166,34 202,42 202,138 166,146" fill="#CFE2F2" stroke="#475569" stroke-width="1.4"/>
      </svg>`,
    'shutter-window': `
      <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
        <rect x="48" y="16" width="144" height="26" rx="2" fill="${frameColor}" stroke="${stroke}" stroke-width="1.5"/>
        <rect x="48" y="42" width="144" height="120" rx="2" fill="${frameColor}" stroke="${stroke}" stroke-width="1.5"/>
        <rect x="58" y="50" width="124" height="102" fill="#DCEAF5" stroke="#94A3B8"/>
        <g fill="${frameColor}" stroke="#64748B" stroke-width="0.6">
          <rect x="56" y="44" width="128" height="9"/>
          <rect x="56" y="54" width="128" height="9"/>
          <rect x="56" y="64" width="128" height="9"/>
          <rect x="56" y="74" width="128" height="9"/>
        </g>
      </svg>`,
    'profile-section': `
      <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
        <g transform="translate(55, 22)">
          <path d="M0,0 H110 V42 H82 V128 H0 Z" fill="${frameColor}" stroke="${stroke}" stroke-width="1.8"/>
          <rect x="8" y="8" width="18" height="26" fill="#E2E8F0" stroke="#94A3B8"/>
          <rect x="30" y="8" width="18" height="26" fill="#E2E8F0" stroke="#94A3B8"/>
          <rect x="52" y="8" width="22" height="26" fill="#E2E8F0" stroke="#94A3B8"/>
          <rect x="78" y="8" width="24" height="26" fill="#E2E8F0" stroke="#94A3B8"/>
          <rect x="10" y="44" width="62" height="72" fill="#F1F5F9" stroke="#475569" stroke-width="4"/>
          <rect x="92" y="48" width="5" height="76" fill="#93C5FD"/>
          <rect x="104" y="48" width="5" height="76" fill="#BFDBFE"/>
          <rect x="116" y="48" width="5" height="76" fill="#93C5FD"/>
        </g>
      </svg>`
  };

  return svgs[product.proceduralType] || svgs['casement-window'];
}
