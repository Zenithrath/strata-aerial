"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

const PRESETS = [
  { label: "Ortofoto RGB", value: 92 },
  { label: "50 / 50 Split", value: 50 },
  { label: "LiDAR DEM", value: 8 },
] as const;

type DatasetView = "compare" | "pointcloud";

export default function LidarCompareSlider() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [view, setView] = useState<DatasetView>("compare");
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(2, Math.min(98, raw));
    setPercent(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPercent((p) => Math.max(2, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPercent((p) => Math.min(98, p + 4));
    }
  };

  const transectElevation = (118.4 + Math.sin((percent / 100) * Math.PI) * 74.6).toFixed(1);

  return (
    <div className="border border-[#DCDCD5] bg-white">
      {/* Top Dataset Mode + Instrument Readout Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCDCD5] bg-[#FAFAF7] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setView("compare")}
            className={`cursor-pointer border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
              view === "compare"
                ? "border-[#111315] bg-[#111315] text-white"
                : "border-[#DCDCD5] bg-white text-[#565B62] hover:border-[#111315] hover:text-[#111315]"
            }`}
          >
            01 · Pit Tambang (RGB ↔ DEM)
          </button>
          <button
            type="button"
            onClick={() => setView("pointcloud")}
            className={`cursor-pointer border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
              view === "pointcloud"
                ? "border-[#111315] bg-[#111315] text-white"
                : "border-[#DCDCD5] bg-white text-[#565B62] hover:border-[#111315] hover:text-[#111315]"
            }`}
          >
            02 · Raw LiDAR Point Cloud
          </button>
        </div>

        {view === "compare" ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#565B62] md:inline">
              ELEV {transectElevation}M · SPLIT {percent.toFixed(0)}%
            </span>
            <div className="flex items-center gap-1">
              {PRESETS.map((preset) => {
                const isNear = Math.abs(percent - preset.value) < 6;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPercent(preset.value)}
                    className={`cursor-pointer border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] transition-colors ${
                      isNear
                        ? "border-[#D93829] bg-[#D93829] text-white"
                        : "border-[#DCDCD5] bg-white text-[#565B62] hover:border-[#111315] hover:text-[#111315]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#565B62]">
            LAS V1.4 · SWISS AIRBORNE LIDAR SAMPLE
          </span>
        )}
      </div>

      {/* Interactive Viewport */}
      {view === "compare" ? (
        <div
          ref={containerRef}
          role="slider"
          tabIndex={0}
          aria-label="Perbandingan Citra Tambang RGB Asli dan Peta Elevasi Kontur LiDAR"
          aria-valuemin={2}
          aria-valuemax={98}
          aria-valuenow={Math.round(percent)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden bg-[#EAEAE4] select-none touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D93829] sm:aspect-[16/9]"
        >
          {/* Base Layer (Right Side): Pixel-Aligned Swiss Hypsometric DEM + Contours */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/compare-lidar.jpg"
            alt="Peta Digital Elevation Model LiDAR dan garis kontur elevasi tambang terbuka"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Right Layer Badge — hides cleanly when split pushes past right edge */}
          <div
            className={`pointer-events-none absolute right-3 top-3 border border-[#111315]/20 bg-[#F4F4F0]/92 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#111315] transition-opacity duration-150 sm:right-4 sm:top-4 sm:px-2.5 sm:text-[10px] ${
              percent > 74 ? "opacity-0" : "opacity-100"
            }`}
          >
            02 · LIDAR DEM
            <span className="hidden sm:inline"> + KONTUR 0.5 M</span>
          </div>

          {/* Clipped Layer (Left Side): Real Open-Pit Aerial RGB Photo */}
          <div
            className="pointer-events-none absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/compare-ortho.jpg"
              alt="Foto udara asli tambang terbuka berteras"
              draggable={false}
              className="h-full w-full object-cover"
            />
            {/* Left Layer Badge inside clipped layer — never crosses the red divider! */}
            <div
              className={`pointer-events-none absolute left-3 top-3 border border-white/25 bg-[#111315]/82 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white transition-opacity duration-150 sm:left-4 sm:top-4 sm:px-2.5 sm:text-[10px] ${
                percent < 26 ? "opacity-0" : "opacity-100"
              }`}
            >
              01 · ORTOFOTO RGB
              <span className="hidden sm:inline"> · 1.2 CM/PX</span>
            </div>
          </div>

          {/* Precision Laser-Red Hairline Sweep Divider */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-[1.5px] bg-[#D93829]"
            style={{ left: `${percent}%`, transform: "translateX(-50%)" }}
          >
            <div
              className={`absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center border bg-white text-[#111315] shadow-md transition-transform ${
                dragging ? "scale-105 border-[#D93829]" : "border-[#111315]"
              }`}
            >
              <MoveHorizontal className="h-4 w-4" />
            </div>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#111315] px-2 py-0.5 font-mono text-[10px] tabular-nums tracking-[0.1em] text-white">
              Z {transectElevation}m
            </div>
          </div>
        </div>
      ) : (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1722] sm:aspect-[16/9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/real-lidar-cloud.jpg"
            alt="Data asli Point Cloud LiDAR resolusi tinggi terminal bandara"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute left-3 top-3 border border-white/25 bg-[#111315]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white sm:left-4 sm:top-4">
            REAL AIRBORNE LIDAR POINT CLOUD · KLASIFIKASI ELEVASI
          </div>
        </div>
      )}

      {/* Bottom Technical Metadata Strip */}
      <div className="grid grid-cols-2 divide-x divide-y divide-[#DCDCD5] border-t border-[#DCDCD5] bg-white sm:grid-cols-4 sm:divide-y-0">
        {[
          { k: "SENSOR", v: "Multi-Return 5 Pantulan" },
          { k: "DATUM", v: "SRGI 2013 · UTM Zone 50S" },
          { k: "FORMAT OUTPUT", v: ".LAS · .GeoTIFF · .DXF" },
          { k: "KLASIFIKASI", v: "Bare-Earth Ground Filtered" },
        ].map((item) => (
          <div key={item.k} className="px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#565B62]">
              {item.k}
            </p>
            <p className="mt-0.5 text-[12.5px] font-medium text-[#111315]">{item.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
