import FadeIn from "./FadeIn";

// PLACEHOLDER REVIEWS — vervang door echte reviews zodra beschikbaar
const reviews = [
  {
    name: "Thomas V.",
    location: "Hasselt",
    stars: 5,
    text: "Ellectium heeft onze volledige Loxone-installatie verzorgd. Van advies tot oplevering — vlekkeloos uitgevoerd. Ons huis is nu echt slim.",
  },
  {
    name: "Sarah & Pieter M.",
    location: "Genk",
    stars: 5,
    text: "Als zelfbouwers wisten we niet goed waar te beginnen met domotica. Jens legde alles helder uit en installeerde een systeem dat perfect bij ons past.",
  },
  {
    name: "Kevin D.",
    location: "Bilzen",
    stars: 5,
    text: "Snelle service, meedenken met de klant en een uitstekend eindresultaat. Ik raad Ellectium aan aan iedereen die slim wil bouwen.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#c9a84c]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="py-24 px-6 bg-[#f8f8f6]">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="mb-14 text-center">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Reviews
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1a1a1a]">
            Wat onze klanten zeggen
          </h2>
          <p className="text-[#6b6b6b] text-sm mt-2">
            Voorbeeldreviews — worden vervangen door echte recensies
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.08}>
              <div className="bg-white rounded-2xl p-7 border border-[#e5e5e3] h-full flex flex-col">
                <Stars count={r.stars} />
                <p className="text-[#1a1a1a] text-sm leading-relaxed mt-4 flex-1">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="mt-6 pt-5 border-t border-[#f0f0ee]">
                  <p className="font-semibold text-[#1a1a1a] text-sm">{r.name}</p>
                  <p className="text-[#6b6b6b] text-xs">{r.location}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
