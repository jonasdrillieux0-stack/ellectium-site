"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,rgba(201,168,76,0.06),transparent)]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Logo wordmark */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <span className="text-white text-5xl sm:text-6xl md:text-7xl font-bold tracking-[0.25em]">
            ELLECTIUM
          </span>
          <div className="flex items-center justify-center gap-3 mt-2">
            <span className="block flex-1 max-w-[80px] h-px bg-[#c9a84c]/40" />
            <span className="text-[#c9a84c] text-[10px] tracking-[0.35em] uppercase font-medium">
              Smart Home Installateur
            </span>
            <span className="block flex-1 max-w-[80px] h-px bg-[#c9a84c]/40" />
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-white text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-5"
        >
          Jouw woning.
          <br />
          <span className="text-white/55">Slim gemaakt.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Wij combineren traditionele elektriciteitsinstallaties met geavanceerde
          Loxone-domotica. Speciaal voor zelfbouwers die het maximale uit hun
          woning willen halen.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="mailto:jens@ellectium.be"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#0a0a0a] font-semibold text-sm px-8 py-4 rounded-full hover:bg-[#f8f8f6] transition-colors"
          >
            Gratis adviesgesprek
          </a>
          <a
            href="#diensten"
            className="inline-flex items-center justify-center gap-2 border border-white/20 text-white text-sm px-8 py-4 rounded-full hover:border-white/40 transition-colors"
          >
            Bekijk onze diensten
          </a>
        </motion.div>
      </div>

      {/* Bottom fade to light bg */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#f8f8f6] to-transparent" />
    </section>
  );
}
