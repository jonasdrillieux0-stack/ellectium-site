import FadeIn from "./FadeIn";

export default function Projects() {
  return (
    <section className="py-24 px-6 bg-[#f0f0ee]">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="mb-14">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Realisaties
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1a1a1a]">
            Referentieprojecten
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <FadeIn key={i} delay={i * 0.07}>
              <div className="rounded-2xl overflow-hidden border border-[#e5e5e3]">
                {/* Placeholder image area */}
                <div className="aspect-[4/3] bg-gradient-to-br from-[#2a2a2a] via-[#1a1a1a] to-[#3a3a3a] flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center mx-auto mb-3">
                      <svg className="w-5 h-5 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <p className="text-white/25 text-xs tracking-widest uppercase">Foto volgt</p>
                  </div>
                </div>
                {/* Card body */}
                <div className="bg-white p-6">
                  <p className="text-[#6b6b6b] text-xs tracking-widest uppercase mb-2">Project {i}</p>
                  <h3 className="font-semibold text-[#1a1a1a] mb-1">Binnenkort meer projecten</h3>
                  <p className="text-[#6b6b6b] text-sm">We bundelen onze realisaties. Neem contact op voor referenties.</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
