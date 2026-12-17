"use client";

import { useMemo, useState } from "react";
import {
  MISSION_RATES,
  formatIdrCompact,
  formatIdrFull,
  type MissionRateConfig,
} from "@/data/strata";
import { ArrowRight, Check } from "lucide-react";

type TerrainKey = "flat" | "hilly" | "dense-canopy";

const TERRAINS: { id: TerrainKey; label: string; factor: number; note: string }[] = [
  { id: "flat", label: "Terbuka / Datar", factor: 1.0, note: "Sabana, pit terbuka, PLTS" },
  { id: "hilly", label: "Berbukit / Terasering", factor: 1.18, note: "Punggungan & tambang dalam" },
  { id: "dense-canopy", label: "Hutan Kanopi Lebat", factor: 1.35, note: "Butuh multi-return 5 pantulan" },
];

const AREA_PRESETS = [50, 250, 1000, 2500];

export interface EstimateBrief {
  missionLabel: string;
  areaHa: number;
  terrainLabel: string;
  flightDays: number;
  estimatedCost: number;
  deliverables: string[];
}

interface SurveyEstimatorProps {
  onApplyBrief: (brief: EstimateBrief) => void;
}

export default function SurveyEstimator({ onApplyBrief }: SurveyEstimatorProps) {
  const [missionId, setMissionId] = useState<MissionRateConfig["id"]>("lidar");
  const [areaHa, setAreaHa] = useState<number>(450);
  const [terrainId, setTerrainId] = useState<TerrainKey>("hilly");
  const [includeGcp, setIncludeGcp] = useState<boolean>(true);

  const mission =
    MISSION_RATES.find((m) => m.id === missionId) ?? MISSION_RATES[0];
  const terrain = TERRAINS.find((t) => t.id === terrainId) ?? TERRAINS[0];

  const calc = useMemo(() => {
    // Economies of scale for large concessions (> 1000 Ha)
    const volumeDiscount = areaHa >= 2500 ? 0.8 : areaHa >= 1000 ? 0.88 : 1.0;
    const variableCost = areaHa * mission.baseRatePerHa * terrain.factor * volumeDiscount;
    const gcpCost = includeGcp ? 7500000 + Math.ceil(areaHa / 400) * 1800000 : 0;
    const rawTotal = Math.max(mission.minMobilization, variableCost) + gcpCost;
    const estimatedCost = Math.round(rawTotal / 500000) * 500000;

    const effectiveHaPerDay = mission.haPerDay / terrain.factor;
    const flightDays = Math.max(1, Math.ceil(areaHa / effectiveHaPerDay));
    const processingDays = Math.max(2, Math.ceil(flightDays * 1.35));

    return {
      estimatedCost,
      flightDays,
      processingDays,
      perHaEffective: Math.round(estimatedCost / Math.max(1, areaHa)),
    };
  }, [areaHa, mission, terrain, includeGcp]);

  return (
    <div className="grid border border-[#DCDCD5] bg-white lg:grid-cols-12">
      {/* Left: Interactive Technical Parameters */}
      <div className="space-y-7 border-b border-[#DCDCD5] p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
        {/* Step 1: Mission Type */}
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#565B62]">
            01 · JENIS AKUISISI DATA
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {MISSION_RATES.map((item) => {
              const active = item.id === missionId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMissionId(item.id)}
                  className={`cursor-pointer border p-3.5 text-left transition-colors ${
                    active
                      ? "border-[#111315] bg-[#111315] text-white"
                      : "border-[#DCDCD5] bg-[#FAFAF7] text-[#111315] hover:border-[#111315]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold">{item.label}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        active ? "text-[#F07163]" : "text-[#565B62]"
                      }`}
                    >
                      {item.gsd}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-[12px] leading-relaxed ${
                      active ? "text-white/75" : "text-[#565B62]"
                    }`}
                  >
                    {item.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Area Slider */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label
              htmlFor="strata-area-range"
              className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#565B62]"
            >
              02 · LUAS AREA SURVEY (HEKTARE)
            </label>
            <span className="font-mono text-2xl font-semibold tabular-nums text-[#111315]">
              {areaHa.toLocaleString("id-ID")}{" "}
              <span className="text-xs font-normal text-[#565B62]">HA</span>
            </span>
          </div>

          <input
            id="strata-area-range"
            type="range"
            min={20}
            max={5000}
            step={10}
            value={areaHa}
            onChange={(e) => setAreaHa(Number(e.target.value))}
            className="strata-range mt-4 w-full"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {AREA_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAreaHa(preset)}
                  className={`cursor-pointer border px-2.5 py-1 font-mono text-[10.5px] tabular-nums transition-colors ${
                    areaHa === preset
                      ? "border-[#D93829] bg-[#D93829] text-white"
                      : "border-[#DCDCD5] bg-white text-[#565B62] hover:border-[#111315] hover:text-[#111315]"
                  }`}
                >
                  {preset.toLocaleString("id-ID")} Ha
                </button>
              ))}
            </div>
            <span className="font-mono text-[10px] text-[#565B62]">
              RENTANG 20 – 5.000 HA
            </span>
          </div>
        </div>

        {/* Step 3: Terrain & GCP */}
        <div className="grid gap-5 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#565B62]">
              03 · KARAKTERISTIK MEDAN
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
              {TERRAINS.map((t) => {
                const active = t.id === terrainId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTerrainId(t.id)}
                    className={`cursor-pointer border px-3 py-2.5 text-left transition-colors ${
                      active
                        ? "border-[#111315] bg-[#111315] text-white"
                        : "border-[#DCDCD5] bg-white text-[#111315] hover:border-[#111315]"
                    }`}
                  >
                    <p className="text-[12px] font-semibold leading-tight">{t.label}</p>
                    <p
                      className={`mt-1 text-[10.5px] leading-snug ${
                        active ? "text-white/70" : "text-[#565B62]"
                      }`}
                    >
                      {t.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sm:col-span-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#565B62]">
              04 · KONTROL GEODETIK
            </p>
            <button
              type="button"
              onClick={() => setIncludeGcp((prev) => !prev)}
              aria-pressed={includeGcp}
              className={`mt-2.5 flex w-full cursor-pointer items-start gap-2.5 border p-3 text-left transition-colors ${
                includeGcp
                  ? "border-[#111315] bg-[#FAFAF7]"
                  : "border-[#DCDCD5] bg-white text-[#565B62]"
              }`}
            >
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                  includeGcp
                    ? "border-[#D93829] bg-[#D93829] text-white"
                    : "border-[#BDBDB4] bg-white"
                }`}
              >
                {includeGcp && <Check className="h-3 w-3" />}
              </span>
              <span>
                <span className="block text-[12px] font-semibold text-[#111315]">
                  Pemasangan GCP &amp; ICP
                </span>
                <span className="mt-0.5 block text-[10.5px] text-[#565B62]">
                  Geodetik statik SRGI 2013
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Right: Instrument Output & Proposal Action */}
      <div className="flex flex-col justify-between bg-[#FAFAF7] p-6 sm:p-8 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between border-b border-[#DCDCD5] pb-4">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D93829]">
              ESTIMASI INDIKATIF MISI
            </span>
            <span className="font-mono text-[10.5px] text-[#565B62]">
              EX-PPN 11%
            </span>
          </div>

          <div className="mt-6">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#565B62]">
              KISARAN INVESTASI PROYEK
            </p>
            <p className="mt-1.5 font-display text-4xl font-semibold tracking-tight tabular-nums text-[#111315] sm:text-[42px]">
              {formatIdrCompact(calc.estimatedCost)}
            </p>
            <p className="mt-1 font-mono text-[11.5px] tabular-nums text-[#565B62]">
              {formatIdrFull(calc.estimatedCost)} · ±{formatIdrFull(calc.perHaEffective)}/Ha
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 divide-x divide-[#DCDCD5] border border-[#DCDCD5] bg-white">
            <div className="p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#565B62]">
                DURASI TERBANG
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#111315]">
                {calc.flightDays} Hari
              </p>
            </div>
            <div className="p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#565B62]">
                OLAH DATA &amp; QA
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#111315]">
                {calc.processingDays} Hari
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#565B62]">
              DELIVERABLE TERMASUK
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {mission.deliverables.map((file) => (
                <span
                  key={file}
                  className="border border-[#DCDCD5] bg-white px-2.5 py-1 font-mono text-[11px] text-[#111315]"
                >
                  {file}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[#DCDCD5] pt-5">
          <button
            type="button"
            onClick={() =>
              onApplyBrief({
                missionLabel: mission.label,
                areaHa,
                terrainLabel: terrain.label,
                flightDays: calc.flightDays,
                estimatedCost: calc.estimatedCost,
                deliverables: mission.deliverables,
              })
            }
            className="inline-flex w-full cursor-pointer items-center justify-between bg-[#111315] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#D93829]"
          >
            <span>Ajukan Proposal Teknis Misi Ini</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-2.5 text-[11.5px] text-[#565B62]">
            Estimasi final mengikuti lokasi mobilisasi, izin ruang udara (KKOP/NOTAM), dan titik ikat proyek.
          </p>
        </div>
      </div>
    </div>
  );
}
