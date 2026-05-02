"use client";
import { motion } from "framer-motion";

const ease = "easeOut" as const;

const tags = [
  "Pizzeria", "Ristorante", "Trattoria", "Bar", "Osteria", "Pasticceria",
  "Pizzeria", "Ristorante", "Trattoria", "Bar", "Osteria", "Pasticceria",
];

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.7, ease },
  };
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-10 pt-28 pb-20">
      {/* Gradient orbs */}
      <div
        className="animate-float pointer-events-none absolute -top-32 right-0 md:right-1/4 w-[500px] h-[500px] rounded-full opacity-25"
        style={{
          background: "radial-gradient(circle, rgb(167,139,250) 0%, rgb(99,102,241) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="animate-float2 pointer-events-none absolute bottom-0 left-0 md:left-1/3 w-[400px] h-[400px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgb(251,191,36) 0%, rgb(239,68,68) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.p {...fadeUp(0)} className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-6">
          Restaurant web design studio
        </motion.p>

        <motion.h1
          {...fadeUp(0.12)}
          className="font-extrabold leading-[0.88] tracking-[-0.04em] text-[#0a0a0a]"
          style={{ fontSize: "clamp(3.2rem, 10vw, 9.5rem)" }}
        >
          Websites for
          <br />
          restaurants
          <br />
          worth visiting.
        </motion.h1>

        <motion.p {...fadeUp(0.24)} className="mt-8 text-base md:text-lg text-gray-500 max-w-lg leading-relaxed">
          fuorimenu. builds fast, polished websites for pizzerias, restaurants,
          and trattorias — ready in 10 days, built to convert hungry guests into
          actual bookings.
        </motion.p>

        <motion.div {...fadeUp(0.36)} className="mt-10 flex flex-wrap gap-3">
          <a href="#work" className="px-7 py-3.5 bg-[#0a0a0a] text-white text-sm font-semibold rounded-full hover:bg-[#333] transition-colors">
            View our work
          </a>
          <a href="#pricing" className="px-7 py-3.5 border border-gray-200 text-[#0a0a0a] text-sm font-semibold rounded-full hover:bg-gray-50 transition-colors">
            See pricing
          </a>
        </motion.div>
      </div>

      {/* Scrolling tag strip */}
      <motion.div
        {...fadeUp(0.48)}
        className="relative z-10 mt-20 md:mt-28 overflow-hidden"
        style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}
      >
        <div className="flex animate-marquee whitespace-nowrap gap-6">
          {tags.map((t, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-5 py-2 border border-gray-200 rounded-full text-sm text-gray-400 font-medium shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gray-300 inline-block" />
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
