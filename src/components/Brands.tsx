import FadeIn from "./FadeIn";

const brands = [
  { name: "Loxone", sub: "Smart Home Platform", featured: true },
  { name: "Niko", sub: "Schakelmateriaal" },
  { name: "Schneider", sub: "Elektrische installaties" },
  { name: "Eaton", sub: "Energieoplossingen" },
];

export default function Brands() {
  return (
    <section id="merken" className="py-24 px-6 bg-[#f8f8f6]">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="mb-14 text-center">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Merken
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1a1a1a]">
            Merken waarmee we werken
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {brands.map((b, i) => (
            <FadeIn key={b.name} delay={i * 0.07}>
              <div
                className={`rounded-2xl border p-8 text-center transition-all duration-300 hover:-translate-y-0.5 ${
                  b.featured
                    ? "border-[#2a2a2a] bg-[#2a2a2a] text-white"
                    : "border-[#e5e5e3] bg-white text-[#1a1a1a] hover:border-[#2a2a2a]/30"
                }`}
              >
                <p className={`text-2xl font-bold tracking-wider mb-1 ${b.featured ? "text-white" : "text-[#1a1a1a]"}`}>
                  {b.name}
                </p>
                <p className={`text-xs tracking-widest uppercase ${b.featured ? "text-white/40" : "text-[#6b6b6b]"}`}>
                  {b.sub}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
