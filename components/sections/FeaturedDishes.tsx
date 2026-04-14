import Link from "next/link";
import { featuredDishes } from "@/lib/data";
import MenuItemCard from "@/components/ui/MenuItemCard";

export default function FeaturedDishes() {
  return (
    <section className="section-padding bg-cream">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-ember-500 text-xs font-semibold tracking-widest uppercase mb-3">
              Most Loved
            </p>
            <h2 className="heading-display text-4xl lg:text-5xl text-charcoal-900 text-balance">
              Featured Dishes
            </h2>
          </div>
          <Link
            href="/menu"
            className="self-start sm:self-auto flex items-center gap-2 text-sm font-medium text-charcoal-900 hover:text-ember-500 transition-colors duration-200 group"
          >
            See full menu
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              <path
                d="M3 8H13M9 4L13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDishes.map((dish) => (
            <MenuItemCard key={dish.id} item={dish} />
          ))}
        </div>
      </div>
    </section>
  );
}
