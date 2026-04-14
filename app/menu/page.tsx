import type { Metadata } from "next";
import MenuFilter from "@/components/ui/MenuFilter";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore our full menu — premium grills, craft burgers, signature drinks, and sides. Something for everyone at Grill & Chill.",
};

export default function MenuPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-charcoal-900 pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="section-container">
          <p className="text-ember-400 text-xs font-semibold tracking-widest uppercase mb-4">
            What We Serve
          </p>
          <h1 className="heading-display text-white text-5xl lg:text-6xl mb-5 text-balance">
            Our Menu
          </h1>
          <p className="text-white/55 text-lg max-w-xl leading-relaxed">
            Everything is made fresh daily. Our grill runs from open to close —
            so whatever time you arrive, the fire is ready.
          </p>
        </div>
      </section>

      {/* Decorative edge */}
      <div className="h-3 bg-ember-500" />

      {/* Menu grid */}
      <section className="section-padding bg-cream">
        <div className="section-container">
          <MenuFilter />
        </div>
      </section>

      {/* Allergy / note bar */}
      <section className="bg-white border-t border-gray-100 py-10">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-ember-100 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="#E8873A" strokeWidth="1.4"/>
                  <path d="M8 5V8.5M8 10.5V11" stroke="#E8873A" strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-semibold text-sm text-charcoal-900">Dietary info</span>
            </div>
            <p className="text-stone text-sm leading-relaxed">
              Please let your server know about any allergies or dietary requirements.
              Vegetarian, vegan, and gluten-free adaptations are available on most dishes.
              Prices include tax. Menu changes seasonally.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
