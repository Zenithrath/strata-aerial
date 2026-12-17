export interface TelemetryStat {
  id: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface SectorService {
  id: string;
  code: string;
  title: string;
  sector: string;
  summary: string;
  accuracy: string;
  density: string;
  deliverables: string[];
  typicalArea: string;
  useCases: string[];
}

export interface DroneSystem {
  id: string;
  code: string;
  name: string;
  category: string;
  tagline: string;
  image: string;
  specs: {
    label: string;
    value: string;
  }[];
  sensorSuite: string;
  bestFor: string;
}

export interface CoverageCorridor {
  id: string;
  name: string;
  region: string;
  coords: string;
  /** Normalized SVG coordinates on 1000 x 380 Indonesia archipelago canvas */
  x: number;
  y: number;
  hectares: string;
  missions: number;
  primarySector: string;
  status: "Base Operasi" | "Koridor Aktif" | "Proyek Selesai";
}

export interface CaseStudy {
  id: string;
  code: string;
  clientType: string;
  location: string;
  title: string;
  area: string;
  accuracy: string;
  turnaround: string;
  deliverable: string;
  summary: string;
  image: string;
}

export interface MissionRateConfig {
  id: "lidar" | "stockpile" | "plantation" | "thermal";
  label: string;
  shortDesc: string;
  baseRatePerHa: number;
  minMobilization: number;
  haPerDay: number;
  gsd: string;
  density: string;
  deliverables: string[];
}

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    id: "accuracy",
    value: 1.5,
    decimals: 1,
    prefix: "±",
    suffix: " cm",
    label: "Akurasi Vertikal RTK",
    sublabel: "Terverifikasi GCP Geodetik",
  },
  {
    id: "mapped",
    value: 148,
    suffix: " rb Ha",
    label: "Total Lahan Dipetakan",
    sublabel: "Kalimantan, Sulawesi & Sumatra",
  },
  {
    id: "density",
    value: 480,
    suffix: " pts/m²",
    label: "Densitas Point Cloud",
    sublabel: "Multi-Return 5 Pantulan Kanopi",
  },
  {
    id: "flight",
    value: 3400,
    suffix: "+ jam",
    label: "Jam Terbang Komersial",
    sublabel: "Zero Incident · CASR Part 107",
  },
];

export const SECTORS: SectorService[] = [
  {
    id: "lidar-topo",
    code: "SRV-01",
    title: "Pemetaan Topografi LiDAR",
    sector: "Infrastruktur & Rekayasa Sipil",
    summary:
      "Menembus tajuk hutan tropis lebat dengan laser multi-return untuk menghasilkan kontur permukaan tanah asli (bare-earth DTM) siap pakai untuk perencanaan jalan, bendungan, dan kawasan industri.",
    accuracy: "RMSE Z ≤ 3.5 cm",
    density: "300 – 600 pts/m²",
    deliverables: [".LAS / .LAZ", "DTM / DSM .GeoTIFF", "Kontur .DXF / .DWG", "Laporan QA/QC GCP"],
    typicalArea: "100 – 15.000 Ha",
    useCases: [
      "Trase jalan hauling, rel & koridor pipa energi",
      "Perencanaan cut-and-fill kawasan industri & IKN",
      "Pemodelan hidrologi DAS & mitigasi lereng",
    ],
  },
  {
    id: "stockpile-vol",
    code: "SRV-02",
    title: "Audit Volumetrik & Tambang",
    sector: "Pertambangan Batubara & Nikel",
    summary:
      "Perhitungan volume stockpile, pit progress bulanan, dan rekonsiliasi overburden dengan repeatability tinggi tanpa menghentikan lalu lintas alat berat di area operasional.",
    accuracy: "Deviasi Vol. < 0.8%",
    density: "GSD 1.2 cm/px",
    deliverables: ["Laporan Volume .PDF", "Surface .DXF (Minescape/Surpac)", "Ortofoto .ECW", "Perbandingan Cut/Fill"],
    typicalArea: "20 – 2.500 Ha",
    useCases: [
      "Rekonsiliasi bulanan stockpile ROM & pelabuhan jetty",
      "Monitoring kemiringan bench & stabilitas dinding pit",
      "Verifikasi progres kontraktor overburden",
    ],
  },
  {
    id: "plantation",
    code: "SRV-03",
    title: "Pemetaan Perkebunan & Kehutanan",
    sector: "Agribisnis Sawit & HTI",
    summary:
      "Akuisisi ortofoto resolusi tinggi dan indeks vegetasi multispektral hingga 1.200 hektare per hari menggunakan armada VTOL untuk sensus pokok otomatis dan deteksi blok tergenang.",
    accuracy: "GSD 2.5 cm/px",
    density: "1.200 Ha / Hari",
    deliverables: ["Ortomosaik .GeoTIFF", "Tree Counting .SHP", "Peta NDVI & Drainase", "Web-GIS Tile"],
    typicalArea: "500 – 50.000 Ha",
    useCases: [
      "Sensus pokok kelapa sawit & deteksi titik kosong (sisip)",
      "Pemetaan batas blok HGU, parit drainase & akses panen",
      "Audit kanopi & pemantauan kesehatan tanaman (NDVI)",
    ],
  },
  {
    id: "thermal",
    code: "SRV-04",
    title: "Inspeksi Thermal & Aset Kritis",
    sector: "Energi, PLTS & Utilitas",
    summary:
      "Inspeksi radiometrik inframerah presisi tinggi untuk mendeteksi anomali hotspot pada panel surya, menara transmisi SUTET, flare stack, serta fasilitas kilang tanpa shutdown operasional.",
    accuracy: "Radiometrik ±2°C",
    density: "640×512 LWIR + 45MP",
    deliverables: ["Peta Anomali Thermal", "Foto Visual Zoom 56×", "Koordinat GPS Defect", "Prioritas Perawatan"],
    typicalArea: "5 – 500 MW / Koridor",
    useCases: [
      "Deteksi hot-spot & string failure pada PLTS utilitas",
      "Inspeksi isolator & korona jaringan transmisi tegangan tinggi",
      "Pemodelan 3D Digital Twin struktur jembatan & jetty",
    ],
  },
];

export const FLEET_SYSTEMS: DroneSystem[] = [
  {
    id: "vtol-x9",
    code: "SYS-A1",
    name: "WingtraOne Gen II VTOL",
    category: "Fixed-Wing VTOL Survey",
    tagline: "Armada VTOL buatan Swiss dengan cakupan ekstrem hingga 1.200 Ha/hari dan lepas landas vertikal tanpa landasan pacu.",
    image: "/images/fleet-vtol.jpg",
    sensorSuite: "Sony RX1R II 42MP Full-Frame + Multi-Freq PPK GNSS",
    bestFor: "Koridor panjang, kawasan industri, & konsesi perkebunan luas",
    specs: [
      { label: "Daya Jelajah", value: "59 menit / misi" },
      { label: "Cakupan Harian", value: "1.200 Ha (120m AGL)" },
      { label: "Akurasi PPK/RTK", value: "H: 1.0 cm · V: 1.8 cm" },
      { label: "Ketahanan Angin", value: "Hingga 45 km/jam" },
    ],
  },
  {
    id: "m600-lidar",
    code: "SYS-B2",
    name: "DJI Matrice 600 Pro LiDAR",
    category: "Heavy-Lift Multi-Return LiDAR",
    tagline: "Hexacopter karbon heavy-lift dengan redundansi 6 baterai dan sensor laser multi-return untuk penetrasi tajuk hutan hujan.",
    image: "/images/fleet-lidar.jpg",
    sensorSuite: "Dual-Antenna D-RTK IMU + Multi-Return Laser Scanner",
    bestFor: "Topografi hutan lebat, pit tambang curam, & lereng geoteknik",
    specs: [
      { label: "Densitas Titik", value: "Hingga 600 pts/m²" },
      { label: "Penetrasi Kanopi", value: "5 Return / Pulse" },
      { label: "Payload Maksimal", value: "6,0 kg Sensor Pod" },
      { label: "Sistem Kontrol", value: "Triple-Redundant A3 Pro" },
    ],
  },
  {
    id: "t40-thermal",
    code: "SYS-C3",
    name: "Inspire 2 Dual-Gimbal",
    category: "High-Precision Aerial Inspection",
    tagline: "Wahana rangka magnesium-karbon cepat untuk inspeksi aset energi, struktur jembatan, dan dokumentasi progres konstruksi.",
    image: "/images/fleet-thermal.jpg",
    sensorSuite: "Zenmuse Dual-Lens Optical + Radiometric Thermal Payload",
    bestFor: "PLTS utilitas, jaringan transmisi, pelabuhan & struktur baja",
    specs: [
      { label: "Kecepatan Jelajah", value: "Hingga 94 km/jam" },
      { label: "Stabilisasi Gimbal", value: "3-Axis ±0.01°" },
      { label: "Suhu Operasi", value: "-20°C hingga +45°C" },
      { label: "Deploy Time", value: "< 3 menit siap terbang" },
    ],
  },
];

export const COVERAGE_CORRIDORS: CoverageCorridor[] = [
  {
    id: "riau",
    name: "Pekanbaru — Dumai",
    region: "Riau, Sumatra",
    coords: "0.5071° N · 101.4478° E",
    x: 196,
    y: 162,
    hectares: "31.400 Ha",
    missions: 19,
    primarySector: "Ortofoto & Sensus Pokok Sawit",
    status: "Koridor Aktif",
  },
  {
    id: "jakarta",
    name: "Jakarta — Karawang",
    region: "Jawa Barat",
    coords: "6.2088° S · 106.8456° E",
    x: 318,
    y: 282,
    hectares: "9.800 Ha",
    missions: 27,
    primarySector: "Inspeksi PLTS & Digital Twin Kawasan",
    status: "Base Operasi",
  },
  {
    id: "banjarmasin",
    name: "Banjarbaru — Tanah Bumbu",
    region: "Kalimantan Selatan",
    coords: "3.4414° S · 114.8308° E",
    x: 472,
    y: 236,
    hectares: "28.600 Ha",
    missions: 34,
    primarySector: "Audit Volumetrik & Hauling Batubara",
    status: "Koridor Aktif",
  },
  {
    id: "balikpapan",
    name: "Balikpapan — Sepaku (IKN)",
    region: "Kalimantan Timur",
    coords: "1.2379° S · 116.8529° E",
    x: 504,
    y: 196,
    hectares: "42.200 Ha",
    missions: 58,
    primarySector: "Topografi LiDAR Koridor & Infrastruktur",
    status: "Base Operasi",
  },
  {
    id: "sangatta",
    name: "Sangatta — Berau",
    region: "Kalimantan Timur",
    coords: "0.5110° N · 117.5342° E",
    x: 516,
    y: 158,
    hectares: "24.500 Ha",
    missions: 22,
    primarySector: "Pit Progress & Stabilitas Lereng",
    status: "Koridor Aktif",
  },
  {
    id: "morowali",
    name: "Morowali — Konawe",
    region: "Sulawesi Tengah & Tenggara",
    coords: "2.8390° S · 122.1422° E",
    x: 612,
    y: 222,
    hectares: "12.100 Ha",
    missions: 14,
    primarySector: "LiDAR Konsesi Nikel & Jetty Smelter",
    status: "Proyek Selesai",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-ikn",
    code: "DOC-2026-014",
    clientType: "Konsorsium Infrastruktur Nasional",
    location: "Penajam Paser Utara, Kalimantan Timur",
    title: "Akuisisi LiDAR Bare-Earth 4.800 Ha untuk Trase Jalan Logistik",
    area: "4.800 Ha",
    accuracy: "RMSE Z 2.4 cm",
    turnaround: "9 Hari Kerja",
    deliverable: "LAS v1.4 · Kontur 0.5m DXF · DTM 25cm",
    summary:
      "Menembus vegetasi hutan sekunder rapat dengan densitas rata-rata 420 pts/m² dan 18 titik ikat geodetik statik untuk desain geometrik jalan tol.",
    image: "/images/hero-vtol.jpg",
  },
  {
    id: "cs-pit",
    code: "DOC-2026-021",
    clientType: "Operator Tambang Batubara Terbuka",
    location: "Kutai Timur & Tanah Bumbu",
    title: "Rekonsiliasi Volumetrik Pit & Stockpile Bulanan Berkelanjutan",
    area: "1.650 Ha / Bulan",
    accuracy: "Deviasi 0.42%",
    turnaround: "24 Jam SLA",
    deliverable: "Surface Minescape · Laporan Volume · Ortofoto 1.5cm",
    summary:
      "Pengukuran cepat seluruh area pit aktif dan ROM stockpile tanpa menghentikan siklus hauling, langsung masuk sistem rekonsiliasi tambang keesokan paginya.",
    image: "/images/case-mine.jpg",
  },
  {
    id: "cs-solar",
    code: "DOC-2026-029",
    clientType: "Independent Power Producer (IPP)",
    location: "Kawasan Industri Jawa Barat & Bali",
    title: "Audit Radiometrik Thermal & Digital Twin 85 MWp Pembangkit Surya",
    area: "112 Ha Array",
    accuracy: "Thermal ±1.8°C",
    turnaround: "4 Hari Kerja",
    deliverable: "Peta Anomali GPS · Klasifikasi IEC TS 62446",
    summary:
      "Mengidentifikasi 64 modul bypass-diode fault dan 11 anomali string secara presisi hingga level koordinat panel, memulihkan output daya hingga 4,3%.",
    image: "/images/case-solar.jpg",
  },
];

export const MISSION_RATES: MissionRateConfig[] = [
  {
    id: "lidar",
    label: "Topografi LiDAR",
    shortDesc: "Laser multi-return menembus kanopi, output DTM/DSM & kontur presisi.",
    baseRatePerHa: 185000,
    minMobilization: 28000000,
    haPerDay: 350,
    gsd: "RMSE Z ≤ 3.5 cm",
    density: "420 pts/m²",
    deliverables: [".LAS / .LAZ", "DTM .GeoTIFF", "Kontur 0.5m .DXF", "Laporan GCP"],
  },
  {
    id: "stockpile",
    label: "Volumetrik Tambang",
    shortDesc: "Ortofoto resolusi 1.2 cm + kalkulasi cut/fill & stockpile ROM.",
    baseRatePerHa: 145000,
    minMobilization: 22000000,
    haPerDay: 450,
    gsd: "GSD 1.2 cm/px",
    density: "Deviasi < 0.8%",
    deliverables: ["Laporan Volume .PDF", "Surface .DXF", "Ortofoto .ECW", "Peta Cut/Fill"],
  },
  {
    id: "plantation",
    label: "Ortofoto Perkebunan",
    shortDesc: "Cakupan luas cepat armada VTOL, sensus pokok & peta drainase blok.",
    baseRatePerHa: 65000,
    minMobilization: 18500000,
    haPerDay: 1100,
    gsd: "GSD 2.5 cm/px",
    density: "Tree Count + NDVI",
    deliverables: ["Ortomosaik .GeoTIFF", "Sensus Pokok .SHP", "Peta NDVI", "Tile GIS"],
  },
  {
    id: "thermal",
    label: "Inspeksi Thermal",
    shortDesc: "Audit radiometrik inframerah PLTS, transmisi SUTET & fasilitas energi.",
    baseRatePerHa: 240000,
    minMobilization: 24000000,
    haPerDay: 180,
    gsd: "640×512 LWIR",
    density: "Sensitivitas ±2°C",
    deliverables: ["Peta Hotspot .GeoJSON", "Foto Visual 45MP", "Laporan IEC", "Prioritas Aset"],
  },
];

export const CERTIFICATIONS = [
  { code: "CASR 107", label: "Sertifikasi Operasi Drone Komersial DKUPPU" },
  { code: "ISO 9001", label: "Sistem Manajemen Mutu Akuisisi Geospasial" },
  { code: "SMK3", label: "Kepatuhan Keselamatan Operasi Pertambangan" },
  { code: "BIG / IGI", label: "Standar Kontrol Geodetik & Datum SRGI 2013" },
];

export function formatIdrCompact(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `Rp ${(amount / 1_000_000_000).toFixed(2).replace(".", ",")} M`;
  }
  return `Rp ${Math.round(amount / 1_000_000).toLocaleString("id-ID")} jt`;
}

export function formatIdrFull(amount: number): string {
  return "Rp " + Math.round(amount).toLocaleString("id-ID");
}
