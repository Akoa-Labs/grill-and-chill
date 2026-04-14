import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const hours = [
  { day: "Monday – Thursday", time: "11:00 – 22:00" },
  { day: "Friday – Saturday", time: "11:00 – 23:30" },
  { day: "Sunday", time: "12:00 – 21:00" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-white">
      <div className="section-container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <span className="w-8 h-8 rounded-full bg-ember-500 flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2C8 2 4 5 4 9C4 11.2 5.8 13 8 13C10.2 13 12 11.2 12 9C12 5 8 2 8 2Z" fill="white"/>
                  <path d="M8 6C8 6 6.5 7.5 6.5 9C6.5 9.83 7.17 10.5 8 10.5C8.83 10.5 9.5 9.83 9.5 9C9.5 7.5 8 6 8 6Z" fill="#E8873A"/>
                </svg>
              </span>
              <span className="font-display font-bold text-xl tracking-tight">
                Grill <span className="text-ember-400">&amp;</span> Chill
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Premium grilled dishes and craft burgers served in a warm, relaxed atmosphere since 2018.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-ember-400 mb-5">
              Navigate
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-ember-400 mb-5">
              Opening Hours
            </h3>
            <ul className="space-y-3">
              {hours.map(({ day, time }) => (
                <li key={day} className="flex flex-col">
                  <span className="text-white/40 text-xs uppercase tracking-wide">{day}</span>
                  <span className="text-white/80 text-sm">{time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-ember-400 mb-5">
              Find Us
            </h3>
            <address className="not-italic space-y-3 text-white/60 text-sm">
              <p className="leading-relaxed">
                42 Ember Street<br />
                Brooklyn, NY 11201
              </p>
              <p>
                <a
                  href="tel:+12125550180"
                  className="hover:text-white transition-colors duration-200"
                >
                  +1 (212) 555-0180
                </a>
              </p>
              <p>
                <a
                  href="mailto:hello@grillandchill.com"
                  className="hover:text-white transition-colors duration-200"
                >
                  hello@grillandchill.com
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Grill &amp; Chill. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 hover:text-white/70 text-xs transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-white/30 hover:text-white/70 text-xs transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
