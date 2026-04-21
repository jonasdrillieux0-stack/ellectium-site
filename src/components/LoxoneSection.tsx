import FadeIn from "./FadeIn";

const bullets = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Comfort",
    desc: "Verlichting, verwarming, zonwering en audio — alles reageert automatisch op uw aanwezigheid en gewoonten.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Energie",
    desc: "Loxone optimaliseert automatisch uw energieverbruik en brengt uw factuur naar een minimum.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Veiligheid",
    desc: "Slimme toegangscontrole, bewakingscamera-integratie en alarmsystemen beschermen uw gezin en eigendom.",
  },
];

export default function LoxoneSection() {
  return (
    <section id="loxone" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <FadeIn>
              <span className="inline-flex items-center gap-2 border border-[#c9a84c]/40 text-[#c9a84c] text-xs tracking-[0.25em] uppercase font-medium px-4 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
                Loxone Partner
              </span>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
                Het slimste huis
                <br />
                <span className="text-white/40">begint met Loxone</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.14}>
              <p className="text-white/50 text-lg leading-relaxed">
                Loxone is het meest complete domoticaplatform op de markt. Eén
                centraal systeem dat verlichting, klimaat, veiligheid en
                multimedia naadloos integreert — bediend via app, schakelaar of
                stem.
              </p>
            </FadeIn>
          </div>

          {/* Right: Bullets */}
          <div className="flex flex-col gap-5">
            {bullets.map((b, i) => (
              <FadeIn key={b.title} delay={0.1 + i * 0.08} direction="left">
                <div className="flex gap-5 p-6 rounded-2xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.05] transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#c9a84c]/10 text-[#c9a84c] flex items-center justify-center flex-shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{b.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
