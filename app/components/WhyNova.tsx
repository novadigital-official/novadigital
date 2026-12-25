import { Monitor, Layers, MapPin, ShieldCheck } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const pillars = [
  {
    number: "01",
    icon: Monitor,
    title: "Sadece vitrin değil, müşteri getiren site",
    desc: "Süslü ama telefon çaldırmayan siteler yapmıyoruz. Ziyaretçinin 10 saniyede ne iş yaptığınızı anlayıp size ulaşacağı sade ve güven veren sayfalar kuruyoruz.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Kendi canlı markalarımızda test edilmiş yapı",
    desc: "Tadilat, epoksi zemin, klima servisi, nakliyat ve otel organizasyonu alanlarında kendi aktif sitelerimizi yönetiyoruz — teori değil, sahada çalışan sistemler sunuyoruz.",
  },
  {
    number: "03",
    icon: MapPin,
    title: "Google Haritalar ve yapay zeka aramalarına hazır",
    desc: "Siteniz yalnızca tasarım olarak değil; Google Arama, Haritalar ve yapay zeka asistanlarının doğru okuyup önerebileceği teknik standartlarla yayına alınır.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Tek muhatap, net bütçe ve teslim sonrası destek",
    desc: "Karmaşık ajans dili ve bitmeyen ek faturalar yok. Başta konuştuğumuz kapsam ve bütçeyle sitenizi teslim eder, yayından sonra da yanınızda kalırız.",
  },
];

export default function WhyNova() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="neden-nova" className="py-18 sm:py-24 relative bg-[#090C12] border-b border-white/[0.06] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div ref={ref} className={`mb-12 max-w-2xl ${isVisible ? "reveal-up in-view" : "reveal-up"}`}>
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-7 bg-sky-400" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.18em] text-sky-400 uppercase">
              Çalışma Prensibimiz
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
            Neden <span className="text-shimmer">Nova Global Bilişim?</span>
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-400 mt-3 leading-relaxed">
            Esnaftan büyük tesislere kadar her işletmenin kolayca anlayacağı, hızlı çalışan ve gerçek müşteri kazandıran dijital altyapılar.
          </p>
        </div>

        {/* 2×2 Architectural Grid */}
        <div className="grid sm:grid-cols-2 gap-5 mb-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className={`bg-white/[0.03] border border-white/[0.08] hover:border-white/15 p-6 sm:p-7 rounded-2xl flex gap-4 transition-all duration-300 ${
                  isVisible ? `reveal-up in-view stagger-${idx + 1}` : "reveal-up"
                }`}
              >
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <span className="text-[11px] font-mono font-bold text-slate-500 tracking-widest">
                    {p.number}
                  </span>
                  <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="font-bold text-white text-[15px] sm:text-base mb-1.5 leading-snug tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Positioning Bar */}
        <div className={`p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-center ${
          isVisible ? "reveal-up in-view stagger-5" : "reveal-up"
        }`}>
          <p className="text-xs sm:text-sm font-semibold text-slate-200">
            <span className="text-sky-400">Nova Global Bilişim</span> — İşletmeniz için sade, hızlı ve müşteri getiren web altyapısı.{" "}
            <span className="text-slate-400 font-normal">Web sitesi · Google Haritalar · SEO &amp; Yapay Zeka Uyumu · Sürekli Destek.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
