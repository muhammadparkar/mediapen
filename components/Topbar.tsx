"use client";

export default function Topbar() {
  return (
    <div className="w-full bg-[#8B0000] text-[#e3beb8]">
      <div className="max-w-[1280px] mx-auto px-6 py-1.5 flex items-center justify-between gap-4">
        <span className="hidden md:block text-[11px] tracking-wide opacity-80">
          PO.Box : 22618, Al Mamoura Plaza Abu Hamour, Doha – Qatar
        </span>
        <a href="mailto:info@mediapenqatar.com" className="hover:text-white transition-colors duration-200 cursor-pointer text-[11px]">
          info@mediapenqatar.com
        </a>
        <div className="flex items-center gap-3 text-[11px]">
          <a href="tel:+97440378755" className="hover:text-white transition-colors duration-200 cursor-pointer whitespace-nowrap">+974 40378755</a>
          <span className="opacity-40">|</span>
          <a href="tel:+97430946800" className="hover:text-white transition-colors duration-200 cursor-pointer whitespace-nowrap">+974 30946800</a>
        </div>
      </div>
    </div>
  );
}
