"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { formatIdrFull } from "@/data/strata";
import type { EstimateBrief } from "@/components/SurveyEstimator";

interface ProposalModalProps {
  open: boolean;
  onClose: () => void;
  contextLabel?: string;
  estimateBrief?: EstimateBrief | null;
}

export default function ProposalModal({
  open,
  onClose,
  contextLabel,
  estimateBrief,
}: ProposalModalProps) {
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState(contextLabel ?? "");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-[#111315]/45 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Form Pengajuan Proposal Misi STRATA"
    >
      <div
        className="absolute inset-0"
        onClick={resetAndClose}
        aria-hidden="true"
      />
      <div className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border border-[#DCDCD5] bg-[#F4F4F0] p-6 shadow-2xl sm:h-auto sm:max-h-[92vh] sm:p-8">
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[#DCDCD5] pb-4">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D93829]">
                MISSION BRIEFING · STRATA AERIAL
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#111315]">
                Ajukan Proposal Teknis
              </h3>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Tutup panel"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[#DCDCD5] bg-white text-[#111315] hover:border-[#111315]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {estimateBrief && (
            <div className="mt-5 border border-[#DCDCD5] bg-white p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#565B62]">
                RINGKASAN ESTIMATOR TERLAMPIR
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-[12.5px]">
                <div>
                  <span className="text-[#565B62]">Layanan:</span>{" "}
                  <strong className="text-[#111315]">{estimateBrief.missionLabel}</strong>
                </div>
                <div>
                  <span className="text-[#565B62]">Luas:</span>{" "}
                  <strong className="font-mono text-[#111315]">
                    {estimateBrief.areaHa.toLocaleString("id-ID")} Ha
                  </strong>
                </div>
                <div>
                  <span className="text-[#565B62]">Medan:</span>{" "}
                  <strong className="text-[#111315]">{estimateBrief.terrainLabel}</strong>
                </div>
                <div>
                  <span className="text-[#565B62]">Estimasi:</span>{" "}
                  <strong className="font-mono text-[#D93829]">
                    {formatIdrFull(estimateBrief.estimatedCost)}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {submitted ? (
            <div className="mt-8 border border-[#111315] bg-white p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center bg-[#D93829] text-white">
                <Check className="h-5 w-5" />
              </div>
              <h4 className="mt-4 font-display text-xl font-semibold text-[#111315]">
                Brief Misi Diterima Tim Geospasial
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#565B62]">
                Lead Flight Engineer kami akan meninjau area poligon / KML dan
                mengirimkan proposal teknis beserta estimasi jadwal mobilisasi dalam{" "}
                <strong className="text-[#111315]">≤ 4 jam kerja</strong>.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 inline-flex cursor-pointer items-center justify-center bg-[#111315] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#D93829]"
              >
                Kembali ke Halaman
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#565B62]">
                  Nama Perusahaan / Instansi
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Contoh: PT Borneo Energi Infrastruktur"
                  className="mt-1.5 w-full border border-[#DCDCD5] bg-white px-3.5 py-2.5 text-sm text-[#111315] outline-none focus:border-[#111315]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#565B62]">
                  Email Korporat atau WhatsApp PIC
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="nama@perusahaan.co.id / 0812-xxxx-xxxx"
                  className="mt-1.5 w-full border border-[#DCDCD5] bg-white px-3.5 py-2.5 text-sm text-[#111315] outline-none focus:border-[#111315]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#565B62]">
                  Lokasi Proyek / Koordinat Area
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Contoh: Kutai Timur, Kalimantan Timur"
                  className="mt-1.5 w-full border border-[#DCDCD5] bg-white px-3.5 py-2.5 text-sm text-[#111315] outline-none focus:border-[#111315]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#565B62]">
                  Catatan Teknis / Target Deadline (Opsional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Sertakan kebutuhan khusus seperti format output Surpac/Minescape, batas KML, atau target tanggal mobilisasi."
                  className="mt-1.5 w-full border border-[#DCDCD5] bg-white px-3.5 py-2.5 text-sm text-[#111315] outline-none focus:border-[#111315]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center bg-[#111315] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#D93829]"
              >
                Kirim Permintaan Proposal Teknis
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
