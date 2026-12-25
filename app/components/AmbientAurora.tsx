"use client";

export default function AmbientAurora() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10 select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural top light — zero animated orb clutter */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[min(960px,100vw)] h-[420px] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.14) 0%, rgba(14,165,233,0.04) 45%, transparent 72%)",
          filter: "blur(64px)",
        }}
      />
    </div>
  );
}
