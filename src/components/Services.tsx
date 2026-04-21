import FadeIn from "./FadeIn";

const services = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Traditionele elektriciteit",
    desc: "Volledige AREI-conforme installaties voor nieuwbouw en renovatie.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Loxone domotica",
    desc: "Gecertificeerde Loxone-installaties voor een volledig slim huis.",
    featured: true,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M18.364 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Slimme automatisatie",
    desc: "Verlichting, zonwering en klimaat automatisch op uw ritme.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
      </svg>
    ),
    title: "Poortautomatie",
    desc: "Poort en garage naadloos geïntegreerd in uw Loxone-systeem.",
  },
];

export default function Services() {
  return (
    <section id="diensten" className="py-24 px-6 bg-[#f0f0ee]">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="mb-14">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Diensten
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1a1a1a]">
            Wat we voor u doen
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.07}>
              <div
                className={`h-full rounded-2xl p-7 border transition-all duration-300 hover:-translate-y-1 ${
                  s.featured
                    ? "bg-[#2a2a2a] border-[#2a2a2a] text-white"
                    : "bg-white border-[#e5e5e3] text-[#1a1a1a] hover:border-[#2a2a2a]/20"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${
                    s.featured ? "bg-white/10 text-[#c9a84c]" : "bg-[#f0f0ee] text-[#c9a84c]"
                  }`}
                >
                  {s.icon}
                </div>
                <h3 className="font-semibold text-base mb-2 leading-snug">{s.title}</h3>
                <p className={`text-sm leading-relaxed ${s.featured ? "text-white/60" : "text-[#6b6b6b]"}`}>
                  {s.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
