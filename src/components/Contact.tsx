import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto text-center">
        <FadeIn>
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-5">
            Contact
          </p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
            Klaar om slimmer te wonen?
          </h2>
        </FadeIn>
        <FadeIn delay={0.14}>
          <p className="text-white/50 text-lg max-w-xl mx-auto mb-10">
            Neem contact op voor een vrijblijvend adviesgesprek. We bekijken
            samen wat het beste past bij uw bouwproject.
          </p>
        </FadeIn>

        <FadeIn delay={0.18}>
          <a
            href="mailto:jens@ellectium.be"
            className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-semibold text-sm px-8 py-4 rounded-full hover:bg-[#f8f8f6] transition-colors mb-14"
          >
            Gratis adviesgesprek aanvragen
          </a>
        </FadeIn>

        <FadeIn delay={0.22}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-10 border-t border-white/10 pt-12">
            {/* Phone */}
            <div className="text-center">
              <p className="text-white/40 text-xs tracking-widest uppercase mb-2">Telefoon</p>
              <a
                href="tel:+32489664842"
                className="text-white text-3xl font-bold tracking-tight hover:text-[#c9a84c] transition-colors"
              >
                0489 66 48 42
              </a>
            </div>

            <div className="hidden sm:block w-px h-12 bg-white/10" />

            {/* Email */}
            <div className="text-center">
              <p className="text-white/40 text-xs tracking-widest uppercase mb-2">E-mail</p>
              <a
                href="mailto:jens@ellectium.be"
                className="text-white text-xl font-medium hover:text-[#c9a84c] transition-colors"
              >
                jens@ellectium.be
              </a>
            </div>

            <div className="hidden sm:block w-px h-12 bg-white/10" />

            {/* Hours */}
            <div className="text-center">
              <p className="text-white/40 text-xs tracking-widest uppercase mb-2">Openingsuren</p>
              <p className="text-white text-xl font-medium">Elke dag</p>
              <p className="text-white/50 text-sm">7u00 – 20u00</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
