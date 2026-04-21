import FadeIn from "./FadeIn";

const groups = [
  {
    icon: "🏗️",
    title: "Zelfbouwers",
    desc: "U bouwt of verbouwt uw eigen woning en wil van bij het begin slimme keuzes maken. Wij begeleiden u van ruwbouw tot afwerking.",
  },
  {
    icon: "🏡",
    title: "Particulieren",
    desc: "Wil u uw bestaande woning upgraden met slimme verlichting, zonwering of beveiliging? We installeren Loxone in elk type woning.",
  },
  {
    icon: "🏢",
    title: "Aannemers & projectontwikkelaars",
    desc: "Op zoek naar een betrouwbare elektropartner voor uw projecten? Ellectium levert consistente kwaliteit op schaal.",
  },
];

export default function Doelgroepen() {
  return (
    <section className="py-24 px-6 bg-[#f8f8f6]">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="mb-14">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Voor wie
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1a1a1a]">
            We werken voor iedereen
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-3 gap-6">
          {groups.map((g, i) => (
            <FadeIn key={g.title} delay={i * 0.08}>
              <div className="bg-white rounded-2xl p-8 border border-[#e5e5e3] h-full">
                <span className="text-3xl mb-5 block">{g.icon}</span>
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-3">{g.title}</h3>
                <p className="text-[#6b6b6b] text-sm leading-relaxed">{g.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
