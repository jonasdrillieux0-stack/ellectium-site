import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="over-ons" className="py-24 px-6 bg-[#f8f8f6]">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Over ons
          </p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1a1a1a] leading-tight mb-8">
            Elektriciteit met een
            <br />
            slimme visie
          </h2>
        </FadeIn>
        <FadeIn delay={0.14}>
          <p className="text-[#6b6b6b] text-lg sm:text-xl leading-relaxed max-w-3xl">
            Ellectium richt zich op zelfbouwers die hun woning willen bouwen of
            verbouwen. Voor alles wat met elektriciteit te maken heeft, kan je
            bij ons terecht. Onze focus ligt op slimme woningoplossingen via{" "}
            <span className="text-[#1a1a1a] font-medium">Loxone</span> — het
            meest complete domoticasysteem op de markt.
          </p>
        </FadeIn>

        <FadeIn delay={0.2} className="mt-12 pt-12 border-t border-[#e5e5e3]">
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { value: "100%", label: "Loxone gecertificeerd" },
              { value: "7/7", label: "Bereikbaar, elke dag" },
              { value: "Limburg & Vl.-Brabant", label: "Actief werkgebied" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold text-[#1a1a1a]">{s.value}</p>
                <p className="text-[#6b6b6b] text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
