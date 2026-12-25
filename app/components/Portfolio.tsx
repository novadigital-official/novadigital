"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Balancer from "react-wrap-balancer";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface Project {
  title: string;
  category: "standart" | "kurumsal" | "profesyonel";
  tag: string;
  badge: string;
  image: string;
  desc: string;
  url: string;
}

export default function Portfolio() {
  const [filter, setFilter] = useState<"all" | "standart" | "kurumsal" | "profesyonel">("all");
  const { ref, isVisible } = useScrollReveal();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps",
    slidesToScroll: 1,
  });

  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(false);

  const projects: Project[] = [
    {
      title: "Nova Organizasyon & Sahne Prodüksiyon",
      category: "profesyonel",
      tag: "Turizm & Etkinlik",
      badge: "Canlı Domain",
      image: "/images/nova-organizasyon-preview.png",
      desc: "Antalya ve Ege otelleri için çok dilli sahne şovları, kongre etkinlik yönetimi, tesis hizmetleri ve teşvik danışmanlığı platformu.",
      url: "https://www.novaorganizasyon7.com.tr/",
    },
    {
      title: "Antalya'da Tadilat & Villa Renovasyonu",
      category: "kurumsal",
      tag: "Mimarlık & Tadilat",
      badge: "Canlı Domain",
      image: "/images/tadilat-preview.jpg",
      desc: "Anahtar teslim ev & villa yenileme, ilçe bazlı yerel SEO sayfaları ve anlık bütçe hesaplayıcı.",
      url: "https://www.antalyadatadilat.com.tr/",
    },
    {
      title: "Antalya Epoksi Zemin Kaplama",
      category: "kurumsal",
      tag: "Endüstriyel & Ticari Zemin",
      badge: "Canlı Domain",
      image: "/images/nova-epoksi-preview.jpg",
      desc: "Fabrika, otopark ve iş yerleri için m² bütçe hesaplayıcılı, 20 sayfalık yerel SEO & GEO altyapılı zemin platformu.",
      url: "https://www.antalyaepoksizemin.com.tr/",
    },
    {
      title: "Antalya Asansörlü Evden Eve Nakliyat",
      category: "standart",
      tag: "Nakliyat & Lojistik",
      badge: "Canlı Domain",
      image: "/images/nakliyat-preview.png",
      desc: "Sigortalı ve 15. kat asansörlü ev taşıma için oda & ilçe bazlı anlık fiyat hesaplama ve WhatsApp teklif hattı.",
      url: "https://www.antalyadanakliyat.com.tr/",
    },
    {
      title: "Antalya Klima Servisi & Bakım",
      category: "standart",
      tag: "İklimlendirme & Teknik Servis",
      badge: "Canlı Domain",
      image: "/images/klima-preview.png",
      desc: "Sabit fiyatlı ilaçlı yıkama, gaz dolumu, montaj ve garantili cihaz vitriniyle doğrudan telefon çaldıran servis sitesi.",
      url: "https://www.antalyadaklimaservisi.com.tr/",
    },
  ];

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnDisabled(!emblaApi.canScrollPrev());
    setNextBtnDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section id="portfoy" className="py-16 md:py-24 relative bg-[#0f172a] overflow-hidden">
      {/* Ambient Blue Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header & Integrated Controls Row */}
        <div ref={ref} className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 ${isVisible ? "reveal-up in-view" : "reveal-up"}`}>
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              <Balancer>
                Sektörünüze Özel <span className="text-shimmer">Canlı Demolar</span>
              </Balancer>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl">
              Hazır şablon değil; her sektöre özel tasarlanmış ve canlıda çalışan gerçek sistemler.
            </p>
          </div>

          {/* Integrated Compact Filter Bar + Arrow Navigation */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-semibold overflow-x-auto no-scrollbar w-full sm:w-auto shrink-0 shadow-lg">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap shrink-0 ${
                filter === "all"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Tümü ({projects.length})
            </button>
            <button
              onClick={() => setFilter("standart")}
              className={`px-2.5 py-1.5 rounded-lg transition-all whitespace-nowrap shrink-0 ${
                filter === "standart"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Standart
            </button>
            <button
              onClick={() => setFilter("kurumsal")}
              className={`px-2.5 py-1.5 rounded-lg transition-all whitespace-nowrap shrink-0 ${
                filter === "kurumsal"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Kurumsal
            </button>
            <button
              onClick={() => setFilter("profesyonel")}
              className={`px-2.5 py-1.5 rounded-lg transition-all whitespace-nowrap shrink-0 ${
                filter === "profesyonel"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Profesyonel
            </button>

            {/* Compact Arrows right beside filter tabs */}
            <div className="flex items-center gap-1 pl-1 ml-auto sm:ml-1 border-l border-slate-800 shrink-0">
              <button
                onClick={scrollPrev}
                disabled={prevBtnDisabled}
                aria-label="Önceki"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white transition active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={scrollNext}
                disabled={nextBtnDisabled}
                aria-label="Sonraki"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white transition active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Embla Carousel — Clean, Modern Visual Cards */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5 py-2">
            {filtered.map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-[0_0_88%] sm:flex-[0_0_330px] md:flex-[0_0_350px] bg-[#121c32]/90 rounded-2xl overflow-hidden flex flex-col justify-between border border-slate-700/60 hover:border-cyan-500/50 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Screenshot Area */}
                <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden border-b border-slate-800/80">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 88vw, 350px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1324]/80 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
                  
                  {/* Subtle top badge on image */}
                  <div className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/40 backdrop-blur-md transition-all shadow-lg">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                  <div>
                    {/* Pill Badges */}
                    <div className="flex items-center justify-between gap-1.5 mb-2.5 flex-wrap">
                      <span className="bg-blue-500/10 text-cyan-400 border border-blue-500/20 text-[11px] px-2.5 py-0.5 rounded-full font-medium">
                        {item.tag}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/5 text-slate-300 border border-white/10">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight group-hover:text-cyan-300 transition-colors line-clamp-1 mb-1.5">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3.5 mt-3 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-cyan-400 group-hover:text-cyan-300">
                    <span>Canlı Demoyu İncele</span>
                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
