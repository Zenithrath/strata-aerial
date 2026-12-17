"use client";

import { useState } from "react";
import { FLEET_SYSTEMS } from "@/data/strata";
import { ArrowUpRight } from "lucide-react";

interface FleetShowcaseProps {
  onSelectFleet?: (fleetName: string) => void;
}

export default function FleetShowcase({ onSelectFleet }: FleetShowcaseProps) {
  const [activeId, setActiveId] = useState(FLEET_SYSTEMS[0].id);
  const current =
    FLEET_SYSTEMS.find((f) => f.id === activeId) ?? FLEET_SYSTEMS[0];

  return (
    <div className="border border-[#DCDCD5] bg-white">
      {/* Top Precision Selector Tabs */}
      <div className="grid grid-cols-1 divide-y divide-[#DCDCD5] border-b border-[#DCDCD5] md:grid-cols-3 md:divide-x md:divide-y-0">
        {FLEET_SYSTEMS.map((sys) => {
          const active = sys.id === current.id;
          return (
            <button
              key={sys.id}
              type="button"
              onClick={() => setActiveId(sys.id)}
              className={`group relative cursor-pointer px-5 py-4 text-left transition-colors ${
                active ? "bg-[#111315] text-white" : "bg-[#FAFAF7] text-[#111315] hover:bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                    active ? "text-[#F07163]" : "text-[#565B62]"
                  }`}
                >
                  {sys.code} · {sys.category}
                </span>
                <span
                  className={`h-1.5 w-1.5 ${
                    active ? "bg-[#D93829]" : "bg-[#CBCBC3] group-hover:bg-[#111315]"
                  }`}
                />
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold tracking-tight">
                {sys.name}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Spec Sheet & Product Cyclorama */}
      <div className="grid lg:grid-cols-12">
        {/* Real Drone Hardware Product Photo */}
        <div
          className={`relative overflow-hidden border-b border-[#DCDCD5] lg:col-span-7 lg:border-b-0 lg:border-r ${
            current.id === "vtol-x9" ? "bg-white" : "bg-[#EEEEE8]"
          }`}
        >
          <div className="relative aspect-[4/3] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.id}
              src={current.image}
              alt={`${current.name} — ${current.category}`}
              className={`h-full w-full transition-opacity duration-300 ${
                current.id === "vtol-x9"
                  ? "object-contain p-6 sm:p-10"
                  : "object-cover"
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 border border-[#DCDCD5] bg-[#F4F4F0]/92 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#111315]"
            >
              {current.code} · FLIGHT READY
            </span>
          </div>
        </div>

        {/* Technical Dossier */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D93829]">
              {current.category}
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111315]">
              {current.name}
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-[#565B62]">
              {current.tagline}
            </p>

            {/* Sensor Suite */}
            <div className="mt-6 border-y border-[#DCDCD5] py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#565B62]">
                KONFIGURASI SENSOR UTAMA
              </p>
              <p className="mt-1 text-[13.5px] font-medium text-[#111315]">
                {current.sensorSuite}
              </p>
            </div>

            {/* 2x2 Technical Specs Grid */}
            <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4">
              {current.specs.map((spec) => (
                <div key={spec.label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#565B62]">
                    {spec.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[13px] font-medium text-[#111315]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-[#FAFAF7] border border-[#E5E5DE] p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#565B62]">
                IDEAL UNTUK
              </p>
              <p className="mt-1 text-[12.5px] text-[#111315]">{current.bestFor}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectFleet?.(current.name)}
            className="mt-7 inline-flex w-full cursor-pointer items-center justify-between border border-[#111315] bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#111315] transition-colors hover:bg-[#111315] hover:text-white"
          >
            <span>Minta Datasheet &amp; Jadwal Unit</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
