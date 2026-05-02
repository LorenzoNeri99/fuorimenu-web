"use client";
import { useState, useRef, FormEvent } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const restaurant = data.get("restaurant") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(`Website request — ${restaurant}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nRestaurant: ${restaurant}\n\n${message}`
    );
    window.location.href = `mailto:lorenzo.neri.work@gmail.com?subject=${subject}&body=${body}`;
    setStatus("success");
  }

  return (
    <section id="contact" className="px-6 md:px-10 py-24 md:py-32 border-t border-gray-100" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4"
            >
              Contact
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-extrabold tracking-[-0.03em] leading-[0.95] text-[#0a0a0a] mb-6"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.5rem)" }}
            >
              Have a restaurant site ready before the next menu print.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-gray-500 text-base leading-relaxed"
            >
              Tell us about your restaurant and we'll get back to you within 24 hours.
            </motion.p>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#0a0a0a]">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="font-bold text-xl text-[#0a0a0a]">Message sent!</h3>
                <p className="text-gray-500 text-sm max-w-xs">Your email client opened with the message pre-filled. We'll be in touch shortly.</p>
                <button onClick={() => setStatus("idle")} className="mt-2 text-sm text-gray-400 hover:text-[#0a0a0a] transition-colors">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#0a0a0a] placeholder-gray-300 focus:outline-none focus:border-[#0a0a0a] transition-colors bg-white"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#0a0a0a] placeholder-gray-300 focus:outline-none focus:border-[#0a0a0a] transition-colors bg-white"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Restaurant name</label>
                  <input
                    name="restaurant"
                    type="text"
                    required
                    placeholder="Pizzeria Nord"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#0a0a0a] placeholder-gray-300 focus:outline-none focus:border-[#0a0a0a] transition-colors bg-white"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your restaurant and what you need…"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#0a0a0a] placeholder-gray-300 focus:outline-none focus:border-[#0a0a0a] transition-colors bg-white resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#0a0a0a] text-white text-sm font-semibold rounded-full hover:bg-[#333] transition-colors"
                >
                  Send message →
                </button>
                <p className="text-xs text-center text-gray-400">
                  Or email directly at{" "}
                  <a href="mailto:lorenzo.neri.work@gmail.com" className="underline hover:text-[#0a0a0a] transition-colors">
                    lorenzo.neri.work@gmail.com
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
