"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Choose your format",
    body: "We start from the restaurant type that fits you best — pizzeria, trattoria, ristorante, bar — and define the pages and sections your guests actually need.",
  },
  {
    n: "02",
    title: "Send your materials",
    body: "Menu, photos, opening hours, reservation link, social handles. We fit everything into the site structure and adapt it to your brand and atmosphere.",
  },
  {
    n: "03",
    title: "Launch in 10 days",
    body: "The site is polished for mobile, tuned for performance, and ready for the first guests. We walk you through how to keep it updated.",
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="px-6 md:px-10 py-24 md:py-32 border-t border-gray-100" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[0.35fr_1fr] gap-12 md:gap-20">
          {/* Label */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mt-1"
            >
              Process
            </motion.p>
          </div>

          {/* Content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-extrabold tracking-[-0.03em] leading-[0.95] text-[#0a0a0a] mb-14"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.5rem)" }}
            >
              Prepared structure,<br />custom finish.
            </motion.h2>

            <div className="grid sm:grid-cols-3 gap-px bg-gray-100 border border-gray-100">
              {steps.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-white p-7 md:p-9"
                >
                  <span className="text-sm font-bold text-gray-200 font-mono">{step.n}</span>
                  <h3 className="mt-6 font-bold text-[#0a0a0a] text-lg leading-tight mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
