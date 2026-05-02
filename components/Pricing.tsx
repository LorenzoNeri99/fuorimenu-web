"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const plans = [
  {
    name: "Base",
    price: "€300",
    period: "one-time",
    tagline: "For restaurants that just need the site.",
    features: [
      "Complete responsive website",
      "Menu, photos, hours, contacts",
      "Google Maps & social links",
      "First revision after draft",
      "Domain connection guide",
      "1 week technical support",
    ],
    cta: "Get started",
    highlight: false,
  },
  {
    name: "Support",
    price: "€50",
    period: "/month",
    tagline: "For restaurants that want it always updated.",
    features: [
      "Everything in Base",
      "Up to 2 changes/month",
      "Bug & technical support",
      "Menu, prices, photos, events",
      "Small improvements over time",
    ],
    cta: "Add support",
    highlight: true,
  },
  {
    name: "Booking",
    price: "€90",
    period: "/month",
    tagline: "For restaurants that want online reservations.",
    features: [
      "Everything in Support",
      "Online booking form on site",
      "Reservation notifications by email",
      "Name, party size, date, time, notes",
      "Technical support included",
    ],
    cta: "Add bookings",
    highlight: false,
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="px-6 md:px-10 py-28 md:py-40 border-t border-gray-200 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4"
        >
          Pricing
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-extrabold tracking-[-0.03em] leading-[0.95] text-[#0a0a0a] mb-14"
          style={{ fontSize: "clamp(2.4rem, 5vw, 5rem)" }}
        >
          Simple, honest pricing.
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-px bg-gray-100 border border-gray-100">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col p-8 md:p-10 ${plan.highlight ? "bg-[#0a0a0a]" : "bg-white"}`}
            >
              <div>
                <p className={`text-xs font-semibold tracking-widest uppercase mb-4 ${plan.highlight ? "text-white/40" : "text-gray-400"}`}>
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`font-extrabold tracking-tight ${plan.highlight ? "text-white" : "text-[#0a0a0a]"}`} style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)", lineHeight: 1 }}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? "text-white/50" : "text-gray-400"}`}>{plan.period}</span>
                </div>
                <p className={`text-sm mb-8 ${plan.highlight ? "text-white/60" : "text-gray-500"}`}>{plan.tagline}</p>
                <ul className="flex flex-col gap-3 mb-10">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`mt-0.5 shrink-0 ${plan.highlight ? "text-white/50" : "text-gray-400"}`}>
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      <span className={plan.highlight ? "text-white/80" : "text-gray-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto">
                <a
                  href="#contact"
                  className={`block text-center py-3.5 rounded-full text-sm font-semibold transition-colors ${
                    plan.highlight
                      ? "bg-white text-[#0a0a0a] hover:bg-gray-100"
                      : "bg-[#0a0a0a] text-white hover:bg-[#333]"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center text-xs text-gray-400"
        >
          Domain purchase is handled by the client. Changes after the first week are quoted separately.
        </motion.p>
      </div>
    </section>
  );
}
