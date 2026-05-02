"use client";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brand */}
          <div className="max-w-xs">
            <a href="#" className="text-2xl font-extrabold tracking-tight hover:opacity-70 transition-opacity">
              fuorimenu.
            </a>
            <p className="mt-3 text-sm text-white/40 leading-relaxed">
              Ready websites for restaurants, bars, cafes, and food concepts.
            </p>
          </div>

          {/* Nav + Contact */}
          <div className="flex flex-col sm:flex-row gap-12">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">Navigation</p>
              <ul className="flex flex-col gap-3">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-white/60 hover:text-white transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">Contact</p>
              <a
                href="mailto:lorenzo.neri.work@gmail.com"
                className="text-sm text-white/60 hover:text-white transition-colors block mb-2"
              >
                lorenzo.neri.work@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} fuorimenu. All rights reserved.
          </p>
          <p className="text-xs text-white/20">Restaurant web design studio</p>
        </div>
      </div>
    </footer>
  );
}
