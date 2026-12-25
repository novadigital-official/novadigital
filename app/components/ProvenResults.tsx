"use client";

import { Globe, Smartphone, ShieldCheck, Headphones } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const metrics = [
  { value: "6 Aktif", label: "Canlı Ticari Marka", subtext: "Kendi yönettiğimiz siteler", icon: Globe },
  { value: "%100 Mobil", label: "Telefon Uyumlu", subtext: "Tek tıkla arama & WhatsApp", icon: Smartphone },
  { value: "SEO + GEO", label: "Google & Yapay Zeka", subtext: "Harita ve arama altyapısı", icon: ShieldCheck },
  { value: "Tek Muhatap", label: "Şeffaf Sözleşme", subtext: "Sürpriz masraf olmadan", icon: Headphones },
];

export default function ProvenResults() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-8 sm:py-10 relative bg-[#0B0F18] border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 ${
            isVisible ? "reveal-scale in-view" : "reveal-scale"
          }`}
        >
          {metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className={`flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/15 transition-colors ${
                  isVisible ? `reveal-up in-view stagger-${idx + 1}` : "reveal-up"
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-sky-400" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-base sm:text-lg font-extrabold text-white tracking-tight leading-tight">
                    {m.value}
                  </span>
                  <span className="text-xs font-semibold text-slate-200 mt-0.5 truncate">
                    {m.label}
                  </span>
                  <span className="text-[11px] text-slate-400 truncate mt-0.5">
                    {m.subtext}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
