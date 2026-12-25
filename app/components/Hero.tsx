"use client";

import Link from "next/link";
import {
  ArrowRight,
  Eye,
  CheckCircle2,
  Globe,
  Smartphone,
  ShieldCheck,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 overflow-hidden border-b border-white/[0.06]">
      {/* Subtle architectural hairlines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_35%,#000_60%,transparent_100%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Crisp, Jargon-Free Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-7 bg-sky-400" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-sky-400 uppercase">
                Antalya Web Tasarım, Yazılım &amp; Büyüme
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.1] mb-5 [text-wrap:balance]">
              İşletmenizi Google'da Öne Çıkaran,{" "}
              <span className="text-shimmer">Telefon Çaldıran</span> Modern Web Siteleri.
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-slate-300 font-normal leading-relaxed max-w-xl mb-8">
              Sadece güzel görünen bir vitrin değil; telefonda anında açılan, Google ve yapay zeka aramalarında müşterilerinizi doğrudan size ulaştıran anahtar teslim web ve yazılım sistemleri kuruyoruz.
            </p>

            {/* Clean Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-9">
              <Link
                href="#iletisim"
                className="btn-shimmer inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all"
              >
                <span>Ücretsiz Ön Görüşme Al</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#portfoy"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 transition-all"
              >
                <Eye className="w-4 h-4 text-sky-400" />
                <span>Canlı Sitelerimizi Görün</span>
              </Link>
            </div>

            {/* 4 Honest Everyday Trust Points */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10 w-full text-xs text-slate-300 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>6 Aktif Canlı Site</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Google &amp; AI Uyumlu</span>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Mobilde Çok Hızlı</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Onay Garantili</span>
              </div>
            </div>
          </div>

          {/* Right Column: Framed Editorial Media */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <div className="w-full max-w-sm sm:max-w-md lg:max-w-none relative">
              <div className="relative rounded-2xl overflow-hidden p-2 bg-white/[0.04] border border-white/12 shadow-2xl shadow-black/70">
                <div className="relative aspect-[16/10] bg-slate-950 rounded-xl overflow-hidden">
                  <video
                    src="/images/8937986-hd_1080_1920_30fps.mp4"
                    poster="/images/hero-reklam-visual.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
