"use client";

import { useMemo, useState } from "react";
import { COVERAGE_CORRIDORS, type CoverageCorridor } from "@/data/strata";
import { ArrowUpRight, MapPin } from "lucide-react";

/**
 * Coarse polygon silhouettes of Indonesia's major island groups on a 1000 x 380 SVG grid
 * used to generate an ultra-crisp Swiss dot-matrix archipelago map (0 WebGL overhead).
 */
const ISLAND_POLYGONS: Array<Array<[number, number]>> = [
  // Sumatra
  [
    [82, 74], [118, 92], [156, 126], [198, 160], [234, 206], [268, 250],
    [252, 266], [218, 232], [176, 190], [134, 146], [96, 110], [72, 86],
  ],
  // Java + Madura
  [
    [282, 274], [336, 282], [404, 294], [462, 300], [496, 306],
    [492, 322], [440, 318], [372, 310], [312, 300], [276, 288],
  ],
  // Bali & Nusa Tenggara chain
  [
    [508, 308], [552, 312], [608, 316], [666, 322], [712, 324],
    [708, 336], [648, 334], [588, 328], [534, 324], [506, 318],
  ],
  // Kalimantan (Borneo)
  [
    [392, 166], [428, 134], [478, 114], [526, 118], [546, 152],
    [532, 198], [516, 238], [486, 256], [442, 250], [404, 236], [386, 204],
  ],
  // Sulawesi
  [
    [578, 164], [612, 148], [658, 142], [668, 156], [628, 168],
    [624, 204], [644, 232], [628, 256], [608, 238], [596, 260],
    [576, 256], [582, 212], [574, 186],
  ],
  // Halmahera / Maluku
  [
    [706, 152], [730, 146], [738, 182], [722, 206], [704, 186],
  ],
  // Seram / Buru
  [
    [706, 232], [758, 234], [762, 250], [708, 248],
  ],
  // Papua (Western New Guinea)
  [
    [794, 188], [842, 184], [912, 206], [954, 224], [958, 284],
    [916, 294], [872, 270], [834, 244], [794, 220],
  ],
];

function pointInPolygon(x: number, y: number, poly: Array<[number, number]>): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 0.0001) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

interface IndonesiaCoverageMapProps {
  onRequestCorridor?: (corridor: CoverageCorridor) => void;
}

export default function IndonesiaCoverageMap({
  onRequestCorridor,
}: IndonesiaCoverageMapProps) {
  const [selectedId, setSelectedId] = useState<string>("balikpapan");

  const active =
    COVERAGE_CORRIDORS.find((c) => c.id === selectedId) ?? COVERAGE_CORRIDORS[3];

  const dots = useMemo(() => {
    const out: Array<{ x: number; y: number; land: boolean }> = [];
    const step = 12;
    for (let y = 52; y <= 352; y += step) {
      for (let x = 56; x <= 968; x += step) {
        let land = false;
        for (const poly of ISLAND_POLYGONS) {
          if (pointInPolygon(x, y, poly)) {
            land = true;
            break;
          }
        }
        if (land) {
          out.push({ x, y, land: true });
        }
      }
    }
    return out;
  }, []);

  const balikpapan = COVERAGE_CORRIDORS.find((c) => c.id === "balikpapan")!;

  return (
    <div className="grid border border-[#DCDCD5] bg-white lg:grid-cols-12">
      {/* Left: Crisp Pure-SVG Dot-Matrix Archipelago Map */}
      <div className="relative overflow-hidden border-b border-[#DCDCD5] bg-[#FAFAF7] p-4 sm:p-6 lg:col-span-8 lg:border-b-0 lg:border-r">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#565B62]">
          <span>JARINGAN MOBILISASI · NUSANTARA</span>
          <span>KLIK TITIK KORIDOR UNTUK TELEMETRI</span>
        </div>

        <svg
          viewBox="0 0 1000 380"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Peta cakupan operasi drone LiDAR STRATA di Indonesia"
        >
          {/* Technical Latitude / Longitude Hairline Grid */}
          {[95, 190, 285].map((gy) => (
            <line
              key={`h-${gy}`}
              x1="30"
              y1={gy}
              x2="970"
              y2={gy}
              stroke="#E6E6DF"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          ))}
          {[200, 400, 600, 800].map((gx) => (
            <line
              key={`v-${gx}`}
              x1={gx}
              y1="32"
              x2={gx}
              y2="356"
              stroke="#E6E6DF"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          ))}

          {/* Equator Reference Line (0°00') */}
          <line x1="30" y1="168" x2="970" y2="168" stroke="#D5D5CC" strokeWidth="1" />
          <text
            x="34"
            y="162"
            fill="#8A8F96"
            fontSize="9"
            fontFamily="var(--font-mono), monospace"
          >
            0°00&apos; EQ
          </text>

          {/* Dot-Matrix Island Silhouettes */}
          {dots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r="2.2" fill="#C9C9C0" />
          ))}

          {/* Subtle Mobilization Flight Vectors from Balikpapan Hub */}
          {COVERAGE_CORRIDORS.filter((c) => c.id !== "balikpapan").map((c) => {
            const isActive = c.id === active.id || active.id === "balikpapan";
            return (
              <line
                key={`line-${c.id}`}
                x1={balikpapan.x}
                y1={balikpapan.y}
                x2={c.x}
                y2={c.y}
                stroke={isActive ? "#D93829" : "#BDBDB4"}
                strokeOpacity={isActive ? 0.5 : 0.35}
                strokeWidth={isActive ? 1.2 : 0.8}
                strokeDasharray="4 4"
              />
            );
          })}

          {/* Interactive Operational Corridor Datum Pins */}
          {COVERAGE_CORRIDORS.map((corridor) => {
            const isSelected = corridor.id === active.id;
            return (
              <g
                key={corridor.id}
                onClick={() => setSelectedId(corridor.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Pilih koridor ${corridor.name}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(corridor.id);
                  }
                }}
              >
                {/* Larger invisible hit area */}
                <circle cx={corridor.x} cy={corridor.y} r="20" fill="transparent" />

                {/* Active Precision Crosshair Ring */}
                {isSelected && (
                  <>
                    <circle
                      cx={corridor.x}
                      cy={corridor.y}
                      r="14"
                      fill="#D93829"
                      fillOpacity="0.12"
                      stroke="#D93829"
                      strokeWidth="1"
                    />
                    <line
                      x1={corridor.x - 19}
                      y1={corridor.y}
                      x2={corridor.x - 10}
                      y2={corridor.y}
                      stroke="#D93829"
                      strokeWidth="1"
                    />
                    <line
                      x1={corridor.x + 10}
                      y1={corridor.y}
                      x2={corridor.x + 19}
                      y2={corridor.y}
                      stroke="#D93829"
                      strokeWidth="1"
                    />
                  </>
                )}

                <circle
                  cx={corridor.x}
                  cy={corridor.y}
                  r={isSelected ? 5.5 : 4.2}
                  fill={isSelected ? "#D93829" : "#111315"}
                  stroke="#FAFAF7"
                  strokeWidth="1.5"
                />

                <text
                  x={corridor.x + 11}
                  y={corridor.y + (corridor.id === "banjarmasin" ? 17 : -9)}
                  fill={isSelected ? "#111315" : "#444950"}
                  stroke="#FAFAF7"
                  strokeWidth="3.5"
                  style={{ paintOrder: "stroke" }}
                  fontSize={isSelected ? "12" : "10.5"}
                  fontWeight={isSelected ? "600" : "500"}
                  fontFamily="var(--font-mono), monospace"
                >
                  {corridor.name.split(" — ")[0].toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Quick Corridor Pills for Mobile Touch */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {COVERAGE_CORRIDORS.map((c) => {
            const isSelected = c.id === active.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedId(c.id)}
                className={`cursor-pointer border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] transition-colors ${
                  isSelected
                    ? "border-[#111315] bg-[#111315] text-white"
                    : "border-[#DCDCD5] bg-white text-[#565B62] hover:border-[#111315] hover:text-[#111315]"
                }`}
              >
                {c.name.split(" — ")[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Selected Corridor Telemetry Dossier */}
      <div className="flex flex-col justify-between p-6 lg:col-span-4">
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-[#DCDCD5] pb-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D93829]">
              <MapPin className="h-3.5 w-3.5" />
              {active.status}
            </span>
            <span className="font-mono text-[10.5px] text-[#565B62]">
              {active.missions} MISI
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#111315]">
            {active.name}
          </h3>
          <p className="mt-1 text-sm text-[#565B62]">{active.region}</p>
          <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-[#565B62]">
            {active.coords}
          </p>

          <div className="mt-6 space-y-3 border-t border-[#DCDCD5] pt-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#565B62]">
                LUAS TERPETAKAN
              </span>
              <span className="font-mono text-base font-semibold text-[#111315]">
                {active.hectares}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#565B62]">
                FOKUS SEKTOR
              </span>
              <span className="text-right text-[13px] font-medium text-[#111315]">
                {active.primarySector}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#565B62]">
                SLA MOBILISASI
              </span>
              <span className="font-mono text-[12.5px] text-[#111315]">
                {active.status === "Base Operasi" ? "≤ 24 Jam" : "48 – 72 Jam"}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onRequestCorridor?.(active)}
          className="mt-8 inline-flex w-full cursor-pointer items-center justify-between border border-[#111315] bg-[#111315] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D93829] hover:border-[#D93829]"
        >
          <span>Jadwalkan Mobilisasi Area Ini</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
