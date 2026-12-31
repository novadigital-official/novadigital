"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MessageSquare, Phone, Mail, MapPin, CheckCircle2, AlertCircle, ShieldCheck } from "lucide-react";
import Balancer from "react-wrap-balancer";

import type { LegalTab } from "./LegalModal";
import { useAnalytics } from "../hooks/useAnalytics";

const formSchema = z.object({
  name: z.string().min(2, "İsim en az 2 karakter olmalıdır"),
  phone: z
    .string()
    .min(10, "Geçerli bir telefon numarası giriniz")
    .max(15, "Geçersiz telefon formatı"),
  service: z.string(),
  notes: z.string().optional(),
});

type ContactFormData = z.infer<typeof formSchema>;

interface ContactProps {
  onOpenLegal?: (tab?: LegalTab) => void;
}

export default function Contact({ onOpenLegal }: ContactProps) {
  const [submitted, setSubmitted] = useState(false);
  const { trackFormSubmit, trackWhatsApp } = useAnalytics();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      service: "Büyüme Paketi (9.999 TL)",
      notes: "",
    },
  });

  const onSubmit = (data: ContactFormData) => {
    // GA4: Form gönderimi — lead attribution için kritik
    trackFormSubmit({
      site: "nova-digital",
      source: "contact-form",
      service_selected: data.service,
    });
    // GA4: WhatsApp açılışı (form sonrası)
    trackWhatsApp({
      site: "nova-digital",
      source: "contact-form",
      service: data.service,
    });

    const msg = `Merhaba Nova Digital,\nİsim: ${data.name}\nTelefon: ${data.phone}\nİlgilenilen Hizmet: ${data.service}\nNot: ${data.notes || "Belirtilmedi"}`;
    const encoded = encodeURIComponent(msg);
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "İletişim Formu",
        name: data.name,
        phone: data.phone,
        service: data.service,
        notes: data.notes || "",
      }),
    }).catch(() => {});
    window.open(`https://wa.me/905070871789?text=${encoded}`, "_blank");
    setSubmitted(true);
  };


  return (
    <section id="iletisim" className="py-16 md:py-24 relative bg-[#0f172a] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header - Unified Center Alignment */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
            <Balancer>
              İşletmenizin Dijital Müşteri Sistemini{" "}
              <span className="text-shimmer">Birlikte Kuralım</span>
            </Balancer>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2.5">
            10 dakika görüşme, ücretsiz ön analiz. Satış baskısı yok.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left - Balanced Height Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3.5">
            <a
              href="https://wa.me/905070871789?text=Merhaba%2C%20%C3%BCcretsiz%20dijital%20analiz%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 sm:p-5 rounded-2xl flex items-center gap-4 border border-emerald-500/30 bg-emerald-950/20 hover:border-emerald-500/50 hover:bg-emerald-950/30 transition-all duration-300 shadow-lg shadow-emerald-950/30"
            >
              <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                    En Hızlı Yanıt (7/24)
                  </p>
                </div>
                <h3 className="text-sm font-extrabold text-white truncate">WhatsApp ile Yazın</h3>
                <p className="text-xs text-slate-400">Anında ücretsiz dijital analiz</p>
              </div>
            </a>

            <a
              href="tel:+905070871789"
              className="p-4 sm:p-5 rounded-2xl flex items-center gap-4 border border-cyan-500/30 bg-cyan-950/20 hover:border-cyan-500/50 hover:bg-cyan-950/30 transition-all duration-300 shadow-lg shadow-cyan-950/30"
            >
              <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 mb-0.5">
                  Doğrudan Telefon Hattı
                </p>
                <h3 className="text-sm font-extrabold text-white truncate">0507 087 17 89</h3>
                <p className="text-xs text-slate-400">09:00 – 20:00 Doğrudan Arama</p>
              </div>
            </a>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="truncate">info@novadigital.com.tr</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Kültür Mah. 3856 Sok. Kepez / Antalya</span>
              </div>
            </div>

            {/* Trust & Guarantee Box to Match Form Height */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-cyan-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-xs text-slate-300 leading-snug">
                <span className="font-bold text-white block">Tasarım Onay Garantisi</span>
                Sitenizi canlı test ortamında görüp onay vermeden bakiye ödemezsiniz.
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl flex flex-col justify-between">
            <div>
              <h3 className="text-base font-extrabold text-white mb-1 tracking-tight">
                Ücretsiz Teklif Al
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Projenizi doğrudan WhatsApp üzerinden iletelim.
              </p>

              {submitted ? (
                <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-center space-y-2">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 mx-auto" />
                  <h4 className="font-bold text-white text-sm">Talebiniz Alındı!</h4>
                  <p className="text-xs text-slate-300">
                    WhatsApp üzerinden mesajınız iletildi. En kısa sürede dönüş sağlıyoruz.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Adınız Soyadınız *
                      </label>
                      <input
                        type="text"
                        {...register("name")}
                        placeholder="Örn: Ahmet Yılmaz"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-white text-xs focus:outline-none focus:bg-slate-950 transition ${
                          errors.name
                            ? "border-rose-500"
                            : "border-slate-800 focus:border-cyan-500"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Telefon / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        {...register("phone")}
                        placeholder="05XX XXX XX XX"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-white text-xs focus:outline-none focus:border-cyan-500 transition ${
                          errors.phone
                            ? "border-rose-500"
                            : "border-slate-800 focus:border-cyan-500"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      İlgilendiğiniz Paket
                    </label>
                    <select
                      {...register("service")}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Başlangıç Paketi (1.999 TL + KDV)">Başlangıç Paketi (1.999 TL + KDV)</option>
                      <option value="Büyüme Paketi (9.999 TL + KDV)">Büyüme Paketi (9.999 TL + KDV)</option>
                      <option value="Satış & Otomasyon Paketi (19.999 TL + KDV)">Satış & Otomasyon Paketi (19.999 TL + KDV)</option>
                      <option value="Google & Meta Reklam Yönetimi">Google & Meta Reklam Yönetimi</option>
                      <option value="Özel Yazılım / Web Uygulaması">Özel Yazılım / Web Uygulaması</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Kısa Not (Opsiyonel)
                    </label>
                    <textarea
                      rows={2}
                      {...register("notes")}
                      placeholder="Sektörünüz veya özel talepleriniz..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500 resize-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[11px] text-slate-300 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      required
                      className="mt-0.5 accent-cyan-500"
                    />
                    <span>
                      <button
                        type="button"
                        onClick={() => onOpenLegal?.("kvkk")}
                        className="text-white underline underline-offset-2 hover:text-cyan-300 cursor-pointer"
                      >
                        6698 sayılı KVKK Aydınlatma Metni
                      </button>
                      {" "}kapsamında iletişim bilgilerimin yalnızca teklif ve proje görüşmesi için işlenmesini onaylıyorum.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="btn-shimmer w-full py-3.5 rounded-xl text-xs font-bold text-white shadow-xl shadow-cyan-500/20"
                  >
                    Ücretsiz Teklif Al
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
