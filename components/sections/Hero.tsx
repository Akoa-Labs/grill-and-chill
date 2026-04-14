import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1800&q=85"
          alt="Grill & Chill restaurant interior with glowing grill"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay - heavier at top for nav legibility, lighter mid-frame */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        {/* Warm ember tint */}
        <div className="absolute inset-0 bg-ember-600/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-container w-full pt-24 pb-20 lg:pt-32">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-ember-400 animate-pulse" />
            <span className="text-white/80 text-xs font-medium tracking-widest uppercase">
              Now Open in Brooklyn
            </span>
          </div>

          {/* Main heading */}
          <h1 className="heading-display text-white text-5xl sm:text-6xl lg:text-7xl mb-6 text-balance">
            Delicious Food,{" "}
            <span className="text-ember-400 italic">Relaxed</span>{" "}
            Vibes
          </h1>

          <p className="text-white/70 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
            Premium live-fire cooking, craft burgers, and ice-cold drinks all
            served in a space that feels like your favourite neighbourhood spot.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-ember-500 hover:bg-ember-400 text-white font-medium px-8 py-4 rounded-full transition-all duration-200 shadow-lg hover:shadow-ember-500/30 hover:shadow-xl text-sm tracking-wide"
            >
              Reserve a Table
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium px-8 py-4 rounded-full border border-white/25 hover:border-white/40 transition-all duration-200 text-sm tracking-wide"
            >
              View Menu
            </Link>
          </div>

          {/* Social proof strip */}
          <div className="mt-12 flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#E8873A">
                  <path d="M8 1.5L9.8 6H14.5L10.6 8.8L12.1 13.5L8 10.7L3.9 13.5L5.4 8.8L1.5 6H6.2L8 1.5Z"/>
                </svg>
              ))}
              <span className="text-white/70 text-sm ml-1">4.9 / 5</span>
            </div>
            <span className="text-white/30 text-sm hidden sm:block">•</span>
            <span className="text-white/60 text-sm">1,200+ reviews on Google</span>
            <span className="text-white/30 text-sm hidden sm:block">•</span>
            <span className="text-white/60 text-sm">Est. 2018</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4V16M10 16L5 11M10 16L15 11" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  );
}
