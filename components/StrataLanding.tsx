"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  CASE_STUDIES,
  CERTIFICATIONS,
  SECTORS,
  TELEMETRY_STATS,
  type CoverageCorridor,
} from "@/data/strata";
import NumberTicker from "@/components/NumberTicker";
import LidarCompareSlider from "@/components/LidarCompareSlider";
import FleetShowcase from "@/components/FleetShowcase";
import IndonesiaCoverageMap from "@/components/IndonesiaCoverageMap";
import SurveyEstimator, { type EstimateBrief } from "@/components/SurveyEstimator";
import ProposalModal from "@/components/ProposalModal";
import StrataLogo from "@/components/StrataLogo";

const NAV_LINKS = [
  { href: "#teknologi", label: "Output LiDAR" },
  { href: "#layanan", label: "Layanan" },
  { href: "#armada", label: "Armada" },
  { href: "#cakupan", label: "Cakupan" },
  { href: "#estimator", label: "Estimator" },
];

export default function StrataLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<string>("");
  const [estimateBrief, setEstimateBrief] = useState<EstimateBrief | null>(null);
  const [activeSectorId, setActiveSectorId] = useState<string>(SECTORS[0].id);

  const openProposal = (opts?: { context?: string; brief?: EstimateBrief | null }) => {
    setModalContext(opts?.context ?? "");
    setEstimateBrief(opts?.brief ?? null);
    setModalOpen(true);
  };

  const handleCorridorRequest = (corridor: CoverageCorridor) => {
    openProposal({
      context: `${corridor.name}, ${corridor.region}`,
      brief: null,
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F4F0] text-[#111315]">
      {/* =====================================================================
          SWISS PRECISION INSTRUMENT NAVBAR
      ===================================================================== */}
      <header className="sticky top-0 z-40 border-b border-[#DCDCD5] bg-[#F4F4F0]/95">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Custom Swiss Precision Geometric Brand Logo */}
          <a href="#" aria-label="STRATA Aerial Beranda">
            <StrataLogo />
          </a>

          {/* Center Precision Nav Links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-[#565B62] transition-colors hover:text-[#111315]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Telemetry Pill + Action CTA */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 border border-[#DCDCD5] bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#565B62] xl:inline-flex">
              <span className="h-1.5 w-1.5 bg-[#D93829]" />
              <span>RTK FIX · ±1.5 CM</span>
            </div>

            <button
              type="button"
              onClick={() => openProposal()}
              className="hidden cursor-pointer items-center gap-2 bg-[#111315] px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D93829] sm:inline-flex"
            >
              <span>Konsultasi Misi</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu navigasi"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#DCDCD5] bg-white text-[#111315] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#DCDCD5] bg-[#FAFAF7] px-4 py-4 lg:hidden">
            <div className="flex flex-col divide-y divide-[#E5E5DE]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-sm font-medium text-[#111315]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openProposal();
              }}
              className="mt-4 inline-flex w-full cursor-pointer items-center justify-between bg-[#111315] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white"
            >
              <span>Ajukan Proposal Misi</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </header>

      <main>
        {/* =====================================================================
            HERO — ARCHITECTURAL SWISS EDITORIAL
        ===================================================================== */}
        <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:px-10 lg:pb-20 lg:pt-11">
          {/* Top Coordinate Eyebrow Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCDCD5] pb-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#565B62]">
            <span className="inline-flex items-center gap-2 text-[#111315]">
              <span className="h-2 w-2 bg-[#D93829]" />
              INSTRUMEN AKUISISI GEOSPASIAL · INDONESIA
            </span>
            <span className="hidden sm:inline">
              DATUM SRGI 2013 · CASR PART 107 CERTIFIED
            </span>
          </div>

          {/* Asymmetric Swiss Typography Block */}
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <h1 className="font-display text-[38px] font-semibold leading-[1.03] tracking-[-0.035em] text-[#111315] sm:text-[54px] lg:text-[66px]">
                Pemetaan LiDAR &amp; Data Udara{" "}
                <span className="text-[#565B62]">Presisi Sentimeter.</span>
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <p className="text-[14.5px] leading-relaxed text-[#565B62]">
                Akuisisi topografi multi-return, audit volumetrik tambang, dan
                inspeksi thermal industri dengan armada VTOL RTK — terverifikasi
                kontrol geodetik untuk keputusan rekayasa tanpa tebakan.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href="#estimator"
                  className="inline-flex items-center gap-2 bg-[#111315] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D93829]"
                >
                  <span>Hitung Estimasi Survey</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#teknologi"
                  className="inline-flex items-center gap-2 border border-[#111315] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#111315] transition-colors hover:bg-[#111315] hover:text-white"
                >
                  <span>Bandingkan Output</span>
                </a>
              </div>
            </div>
          </div>

          {/* Framed Full-Bleed Real Aerial VTOL Plate with Hairline Registration Crosshairs */}
          <div className="mt-8 border border-[#DCDCD5] bg-white p-2 sm:p-2.5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D232A] sm:aspect-[16/9] lg:aspect-[21/8.6]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-vtol.jpg"
                alt="Armada drone VTOL WingtraOne bersiaga di punggungan pegunungan untuk pemetaan topografi presisi"
                className="h-full w-full object-cover object-center"
              />
              {/* Subtle bottom gradient for crisp telemetry legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111315]/78 via-[#111315]/28 to-transparent"
              />

              {/* Four Corner Swiss Drafting Marks */}
              <span aria-hidden="true" className="pointer-events-none absolute left-4 top-3 font-mono text-sm text-white/85 drop-shadow">
                +
              </span>
              <span aria-hidden="true" className="pointer-events-none absolute right-4 top-3 font-mono text-sm text-white/85 drop-shadow">
                +
              </span>

              {/* Top-Left Live Mission Plate */}
              <div className="pointer-events-none absolute left-4 top-4 hidden border border-white/25 bg-[#111315]/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white sm:inline-flex sm:items-center sm:gap-2">
                <span className="h-1.5 w-1.5 bg-[#D93829]" />
                <span>WINGTRAONE GEN II VTOL · SIAP LEPAS LANDAS</span>
              </div>

              {/* Bottom Instrument Strip */}
              <div className="absolute inset-x-4 bottom-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/92">
                <span>LAT -1.2379° S · LON 116.8529° E</span>
                <div className="flex flex-wrap items-center gap-4">
                  <span>ALT 120M AGL</span>
                  <span className="hidden sm:inline">GSD 1.2 CM/PX</span>
                  <span>RTK / PPK FIXED</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Telemetry Number Ticker Bar */}
          <div className="mt-0 grid grid-cols-2 divide-x divide-y divide-[#DCDCD5] border-x border-b border-[#DCDCD5] bg-white lg:grid-cols-4 lg:divide-y-0">
            {TELEMETRY_STATS.map((stat) => (
              <div key={stat.id} className="p-4 sm:p-6">
                <p className="whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-[#111315] sm:text-3xl lg:text-[36px]">
                  <NumberTicker
                    value={stat.value}
                    decimals={stat.decimals}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-1.5 text-[12.5px] font-semibold text-[#111315] sm:text-[13px]">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-[#565B62] sm:text-[10.5px]">
                  {stat.sublabel}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================================
            SECTION 2 — INTERACTIVE ORTOFOTO VS LIDAR ELEVATION COMPARATOR
        ===================================================================== */}
        <section
          id="teknologi"
          className="border-t border-[#DCDCD5] bg-[#EEEEE8]/65 py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D93829]">
                  INSPEKSI OUTPUT DATA
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#111315] sm:text-4xl lg:text-[44px]">
                  Dari citra udara ke model elevasi siap rekayasa.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14.5px] leading-relaxed text-[#565B62]">
                  Geser garis laser di bawah untuk membandingkan{" "}
                  <strong className="font-semibold text-[#111315]">Ortofoto RGB</strong>{" "}
                  resolusi 1,2 cm dengan hasil ekstraksi{" "}
                  <strong className="font-semibold text-[#111315]">
                    LiDAR Digital Elevation Model (DEM)
                  </strong>{" "}
                  dan garis kontur 0,5 meter bebas tutupan vegetasi.
                </p>
              </div>
            </div>

            <LidarCompareSlider />
          </div>
        </section>

        {/* =====================================================================
            SECTION 3 — 4 SEKTOR LAYANAN (HAIRLINE SWISS BENTO GRID)
        ===================================================================== */}
        <section id="layanan" className="border-t border-[#DCDCD5] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D93829]">
                  RUANG LINGKUP OPERASI
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#111315] sm:text-4xl lg:text-[44px]">
                  Empat disiplin akuisisi udara industri.
                </h2>
              </div>
              <p className="max-w-md text-[14px] leading-relaxed text-[#565B62]">
                Setiap proyek mengikuti protokol kontrol kualitas geodetik (GCP &amp;
                ICP) dengan format deliverable standar industri GIS &amp; CAD.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px bg-[#DCDCD5] border border-[#DCDCD5] md:grid-cols-2">
              {SECTORS.map((service) => {
                const isSelected = activeSectorId === service.id;
                return (
                  <article
                    key={service.id}
                    onClick={() => setActiveSectorId(service.id)}
                    className={`group relative flex cursor-pointer flex-col justify-between p-6 transition-colors sm:p-8 ${
                      isSelected ? "bg-white" : "bg-[#FAFAF7] hover:bg-white"
                    }`}
                  >
                    {/* Active Laser-Red Top Indicator Bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[2px] transition-opacity ${
                        isSelected
                          ? "bg-[#D93829] opacity-100"
                          : "bg-[#111315] opacity-0 group-hover:opacity-35"
                      }`}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#565B62]">
                          {service.code} · {service.sector}
                        </span>
                        <span className="font-mono text-[10.5px] font-medium text-[#D93829]">
                          {service.accuracy}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#111315]">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#565B62]">
                        {service.summary}
                      </p>

                      {/* Use Cases */}
                      <ul className="mt-5 space-y-2 border-t border-[#E6E6DF] pt-4">
                        {service.useCases.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[13px] text-[#111315]"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D93829]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom Spec & Deliverables */}
                    <div className="mt-6 border-t border-[#E6E6DF] pt-4">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[#565B62]">
                        <span>CAKUPAN: {service.typicalArea}</span>
                        <span>RESOLUSI: {service.density}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {service.deliverables.map((d) => (
                          <span
                            key={d}
                            className="border border-[#DCDCD5] bg-[#F4F4F0] px-2 py-0.5 font-mono text-[10.5px] text-[#111315]"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 4 — ARMADA & SENSOR SHOWCASE
        ===================================================================== */}
        <section
          id="armada"
          className="border-t border-[#DCDCD5] bg-[#EEEEE8]/65 py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D93829]">
                  ARMADA &amp; INSTRUMEN SENSOR
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#111315] sm:text-4xl lg:text-[44px]">
                  Perangkat keras terkalibrasi untuk medan ekstrem.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14px] leading-relaxed text-[#565B62]">
                  Seluruh wahana dioperasikan pilot berlisensi DKUPPU dengan
                  kalibrasi boresight rutin dan redundansi GNSS dual-frequency
                  RTK/PPK.
                </p>
              </div>
            </div>

            <FleetShowcase
              onSelectFleet={(name) =>
                openProposal({ context: `Permintaan unit & datasheet ${name}` })
              }
            />
          </div>
        </section>

        {/* =====================================================================
            SECTION 5 — JARINGAN CAKUPAN OPERASI NUSANTARA (DOTTED SVG MAP)
        ===================================================================== */}
        <section id="cakupan" className="border-t border-[#DCDCD5] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D93829]">
                  CAKUPAN MOBILISASI
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#111315] sm:text-4xl lg:text-[44px]">
                  Berbasis di Balikpapan &amp; Jakarta, siap gerak ke seluruh
                  Nusantara.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14px] leading-relaxed text-[#565B62]">
                  Tim lapangan dan armada utama kami bersiaga di Kalimantan Timur
                  dan Jawa untuk memangkas biaya mobilisasi proyek tambang, IKN,
                  serta kawasan industri regional.
                </p>
              </div>
            </div>

            <IndonesiaCoverageMap onRequestCorridor={handleCorridorRequest} />
          </div>
        </section>

        {/* =====================================================================
            SECTION 6 — KALKULATOR ESTIMASI SURVEY PER HEKTARE
        ===================================================================== */}
        <section
          id="estimator"
          className="border-t border-[#DCDCD5] bg-[#EEEEE8]/65 py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D93829]">
                  ESTIMATOR MISI INTERAKTIF
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#111315] sm:text-4xl lg:text-[44px]">
                  Simulasi durasi terbang &amp; investasi proyek.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14px] leading-relaxed text-[#565B62]">
                  Atur jenis akuisisi, luas area dalam hektare, serta kontur
                  medan untuk mendapatkan gambaran awal jadwal lapangan, format
                  file deliverable, dan kisaran anggaran.
                </p>
              </div>
            </div>

            <SurveyEstimator
              onApplyBrief={(brief) =>
                openProposal({
                  context: `${brief.missionLabel} — ${brief.areaHa.toLocaleString("id-ID")} Ha`,
                  brief,
                })
              }
            />
          </div>
        </section>

        {/* =====================================================================
            SECTION 7 — STUDI KASUS PROYEK & SERTIFIKASI
        ===================================================================== */}
        <section id="proyek" className="border-t border-[#DCDCD5] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D93829]">
                  ARSIP PENUGASAN
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#111315] sm:text-4xl lg:text-[44px]">
                  Rekam jejak lapangan terverifikasi.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openProposal({ context: "Permintaan sampel data LAS / GeoTIFF" })}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#111315] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#111315] transition-colors hover:bg-[#111315] hover:text-white"
              >
                <span>Minta Sampel Data (.LAS / .DXF)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 3 Case Study Cards */}
            <div className="grid grid-cols-1 gap-px border border-[#DCDCD5] bg-[#DCDCD5] lg:grid-cols-3">
              {CASE_STUDIES.map((cs) => (
                <article key={cs.id} className="flex flex-col justify-between bg-white">
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#DCDCD5] bg-[#EAEAE4]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cs.image}
                        alt={cs.title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 border border-[#DCDCD5] bg-[#F4F4F0]/92 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#111315]">
                        {cs.code}
                      </span>
                    </div>

                    <div className="p-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#565B62]">
                        {cs.clientType} · {cs.location}
                      </p>
                      <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug tracking-tight text-[#111315]">
                        {cs.title}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#565B62]">
                        {cs.summary}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 divide-x divide-[#DCDCD5] border-t border-[#DCDCD5] bg-[#FAFAF7] text-left">
                    <div className="p-3.5">
                      <p className="font-mono text-[9.5px] uppercase text-[#565B62]">LUAS</p>
                      <p className="mt-0.5 font-mono text-[11.5px] font-semibold text-[#111315]">
                        {cs.area}
                      </p>
                    </div>
                    <div className="p-3.5">
                      <p className="font-mono text-[9.5px] uppercase text-[#565B62]">AKURASI</p>
                      <p className="mt-0.5 font-mono text-[11.5px] font-semibold text-[#D93829]">
                        {cs.accuracy}
                      </p>
                    </div>
                    <div className="p-3.5">
                      <p className="font-mono text-[9.5px] uppercase text-[#565B62]">SLA</p>
                      <p className="mt-0.5 font-mono text-[11.5px] font-semibold text-[#111315]">
                        {cs.turnaround}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Official Compliance & Safety Strip */}
            <div className="mt-10 grid grid-cols-1 divide-y divide-[#DCDCD5] border border-[#DCDCD5] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.code} className="flex items-start gap-3 p-5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D93829]" />
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#111315]">
                      {cert.code}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-snug text-[#565B62]">
                      {cert.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            PRE-FOOTER HIGH-CONTRAST MISSION CALLOUT
        ===================================================================== */}
        <section className="border-t border-[#DCDCD5] bg-[#111315] text-white">
          <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-8 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-10 lg:py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#F07163]">
                SIAP MOBILISASI · KONSULTASI TEKNIS GRATIS
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
                Kirim batas poligon (KML/SHP) Anda — kami hitung rencana terbang
                dalam 4 jam.
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openProposal()}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#D93829] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#111315]"
              >
                <span>Ajukan Proposal Misi</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <span>Buka Estimator</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          SWISS ARCHITECTURAL WORDMARK FOOTER
      ===================================================================== */}
      <footer className="border-t border-[#DCDCD5] bg-[#F4F4F0] pt-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <StrataLogo size="sm" />
              <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-[#565B62]">
                PT Strata Aerial Geospasial — perusahaan akuisisi data udara
                berbasis LiDAR multi-return, fotogrametri RTK, dan inspeksi
                radiometrik industri di Indonesia.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#111315]">
                BASE OPERASI KALIMANTAN
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#565B62]">
                Jl. Jenderal Sudirman Kav. 48, Balikpapan Selatan, Kalimantan
                Timur 76114
              </p>
              <p className="mt-2 font-mono text-[11px] text-[#565B62]">
                -1.2675° S · 116.8542° E
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#111315]">
                KANTOR KORPORAT JAKARTA
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#565B62]">
                TB Simatupang Tower B Lt. 14, Cilandak, Jakarta Selatan 12430
              </p>
              <p className="mt-2 font-mono text-[11px] text-[#565B62]">
                ops@strata-aerial.co.id · +62 542 880-4120
              </p>
            </div>

            <div className="md:col-span-2">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#111315]">
                NAVIGASI
              </p>
              <ul className="mt-3 space-y-2 text-[13px] text-[#565B62]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-[#111315]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Massive Crisp Swiss Wordmark Band */}
          <div className="relative overflow-hidden border-t border-[#DCDCD5] py-6 sm:py-8">
            <div className="flex items-end justify-between gap-4">
              <p
                aria-hidden="true"
                className="font-display text-[clamp(3.6rem,15vw,11.5rem)] font-bold leading-[0.82] tracking-[-0.045em] text-[#111315] select-none"
              >
                STRATA
                <span className="text-[#D93829]">.</span>
              </p>
              <div className="hidden pb-2 text-right font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#565B62] sm:block">
                <p>PRECISION LIDAR &amp; AERIAL SURVEY</p>
                <p className="mt-1">© 2026 STRATA AERIAL</p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Mission Proposal Modal */}
      <ProposalModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        contextLabel={modalContext}
        estimateBrief={estimateBrief}
      />
    </div>
  );
}
