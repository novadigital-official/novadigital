"use client";

import Image from "next/image";
import Link from "next/link";
import { LegalTab } from "./LegalModal";

interface FooterProps {
  onOpenLegal?: (tab: LegalTab) => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  const navLinks = [
    { name: "Çözümler",     href: "#cozumler" },
    { name: "Canlı Demolar", href: "#portfoy" },
    { name: "Paketler",     href: "#paketler" },
    { name: "Süreç",        href: "#surec" },
    { name: "SSS",          href: "#sss" },
    { name: "İletişim",     href: "#iletisim" },
  ];

  return (
    <footer className="relative bg-transparent border-t border-white/8 pt-6 pb-[4.5rem] md:pb-6 text-xs text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Single compact row — logo | nav links | legal */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          {/* Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative w-7 h-7 rounded-lg overflow-hidden border border-white/15 shadow-sm shrink-0">
              <Image
                src="/images/logo-nova-digital.png"
                alt="Nova Digital Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-extrabold text-sm tracking-tight text-white font-mono">
                NOVA GLOBAL BİLİŞİM
              </span>
              <span className="text-[10px] text-slate-500 font-medium">
                Web Tasarım & Yazılım Çözümleri
              </span>
            </div>
          </div>

          {/* Nav links — single scrollable row on mobile */}
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-slate-400">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href.startsWith("#") ? `/${link.href}` : link.href}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Legal & Corporate links */}
          <div className="flex items-center gap-3 text-[11px] text-slate-500 shrink-0">
            <Link
              href="/markalarimiz"
              className="text-cyan-400/80 hover:text-cyan-300 font-semibold transition"
            >
              Markalarımız
            </Link>
            <span className="text-slate-700">·</span>
            <button
              onClick={() => onOpenLegal && onOpenLegal("kvkk")}
              className="hover:text-slate-200 transition"
            >
              KVKK
            </button>
            <span className="text-slate-700">·</span>
            <button
              onClick={() => onOpenLegal && onOpenLegal("gizlilik")}
              className="hover:text-slate-200 transition"
            >
              Gizlilik
            </button>
            <span className="text-slate-700">·</span>
            <button
              onClick={() => onOpenLegal && onOpenLegal("cerez")}
              className="hover:text-slate-200 transition"
            >
              Çerez
            </button>
          </div>
        </div>

        {/* Service Pages Internal Linking Cluster */}
        <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400">
          <span className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider">Hizmetlerimiz:</span>
          <Link href="/antalya-web-tasarim" className="hover:text-cyan-400 transition-colors">Antalya Web Tasarım</Link>
          <span className="text-slate-700">·</span>
          <Link href="/google-ads-yonetimi" className="hover:text-cyan-400 transition-colors">Google Ads Yönetimi</Link>
          <span className="text-slate-700">·</span>
          <Link href="/e-ticaret-yazilimi" className="hover:text-cyan-400 transition-colors">E-Ticaret Yazılımı</Link>
          <span className="text-slate-700">·</span>
          <Link href="/mobil-uygulama" className="hover:text-cyan-400 transition-colors">Mobil Uygulama</Link>
          <span className="text-slate-700">·</span>
          <Link href="/meta-reklam-yonetimi" className="hover:text-cyan-400 transition-colors">Meta Reklam Yönetimi</Link>
        </div>

        {/* Copyright */}
        <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-slate-600 text-center">
          © 2026 Nova Digital. NOVA GLOBAL bünyesinde. NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ (MERSİS: 0632159982000001 | Antalya Kurumlar V.D. 632 159 9820). Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
