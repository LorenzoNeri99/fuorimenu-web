"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const services = [
  {
    id: 1,
    title: "Website — One-Shot",
    price: "€300",
    period: "one-time",
    description:
      "A complete, modern website tailored to your restaurant. Includes menu, photos, hours, contacts, Google Maps, social links, and mobile optimisation. First revision included. One week of technical support after delivery.",
    features: [
      "Responsive design (mobile, tablet, desktop)",
      "Menu, photos, hours, contacts",
      "Google Maps & social links",
      "First revision after draft",
      "1 week post-launch support",
    ],
  },
  {
    id: 2,
    title: "Continuous Support",
    price: "€50",
    period: "/month",
    description:
      "Keep your site fresh without touching the code. Up to 2 change requests per month — menu updates, new photos, pricing, opening hours, events, social links — handled by us.",
    features: [
      "Up to 2 changes/month",
      "Bug fixes and technical support",
      "Menu, photos, hours, prices",
      "Events and special offers",
      "Small improvements over time",
    ],
  },
  {
    id: 3,
    title: "Booking System",
    price: "€90",
    period: "/month",
    description:
      "Everything in Continuous Support, plus an online booking system integrated directly into your site. Reservations sent to you via email with guest name, party size, date, time, and notes.",
    features: [
      "All Continuous Support features",
      "Online reservation form",
      "Booking notifications by email",
      "Guest name, party, date, time, notes",
      "Technical support included",
    ],
  },
];

export default function Services() {
  const [open, setOpen] = useState<number | null>(1);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="px-6 md:px-10 py-28 md:py-40 border-t border-gray-200 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Top header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-5"
          >
            Services
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-extrabold tracking-[-0.03em] leading-[0.95] text-[#0a0a0a]"
              style={{ fontSize: "clamp(2.4rem, 5vw, 5rem)" }}
            >
              Three ways to<br />work with us.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-gray-500 text-base leading-relaxed max-w-sm md:text-right"
            >
              We build websites shaped around how restaurants actually work —
              then keep them accurate as your business changes.
            </motion.p>
          </div>
        </div>

        {/* Accordion — full width */}
        <div className="flex flex-col divide-y divide-gray-200 border-t border-b border-gray-200 bg-white">
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  onClick={() => setOpen(open === s.id ? null : s.id)}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-gray-300 font-mono">0{i + 1}</span>
                    <span className="font-bold text-[#0a0a0a] text-base md:text-lg">{s.title}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-gray-400 hidden sm:block">
                      {s.price}
                      <span className="text-xs font-normal">{s.period}</span>
                    </span>
                    <span
                      className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 transition-transform duration-300"
                      style={{ transform: open === s.id ? "rotate(45deg)" : "rotate(0deg)" }}
                    >
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {open === s.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-9">
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.description}</p>
                        <ul className="flex flex-col gap-2">
                          {s.features.map((f) => (
                            <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gray-400 shrink-0">
                                <path d="M20 6L9 17l-5-5" />
                              </svg>
                              {f}
                            </li>
                          ))}
                        </ul>
                        <a
                          href="#contact"
                          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0a0a0a] hover:opacity-60 transition-opacity"
                        >
                          Get started
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
      </div>
    </section>
  );
}

