export default function Footer() {
  return (
    <footer className="bg-[#f8f8f6] border-t border-[#e5e5e3] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold tracking-[0.2em] text-[#1a1a1a]">ELLECTIUM</span>
          <span className="text-[#e5e5e3]">|</span>
          <span className="text-[#6b6b6b] text-xs">Loxone Smart Home Installateur</span>
        </div>

        <div className="flex items-center gap-6 text-[#6b6b6b] text-xs">
          <a href="mailto:jens@ellectium.be" className="hover:text-[#1a1a1a] transition-colors">
            jens@ellectium.be
          </a>
          <a href="tel:+32489664842" className="hover:text-[#1a1a1a] transition-colors">
            0489 66 48 42
          </a>
          <span>© Ellectium 2025</span>
        </div>
      </div>
    </footer>
  );
}
