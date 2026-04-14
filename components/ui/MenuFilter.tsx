"use client";

import { useState } from "react";
import { menuItems } from "@/lib/data";
import MenuItemCard from "@/components/ui/MenuItemCard";
import type { MenuItem } from "@/lib/data";

type Category = "all" | MenuItem["category"];

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "All Items" },
  { key: "grill", label: "From the Grill" },
  { key: "burgers", label: "Burgers" },
  { key: "drinks", label: "Drinks" },
  { key: "sides", label: "Sides" },
];

export default function MenuFilter() {
  const [active, setActive] = useState<Category>("all");

  const filtered =
    active === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === active);

  return (
    <div>
      {/* Category tabs */}
      <div className="flex items-center gap-2 flex-wrap mb-10">
        {categories.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
              active === key
                ? "bg-charcoal-900 text-white shadow-sm"
                : "bg-white text-stone hover:text-charcoal-900 hover:bg-white border border-gray-200"
            }`}
          >
            {label}
            <span
              className={`ml-2 text-xs rounded-full px-1.5 py-0.5 font-semibold ${
                active === key
                  ? "bg-white/15 text-white"
                  : "bg-gray-100 text-stone"
              }`}
            >
              {key === "all"
                ? menuItems.length
                : menuItems.filter((i) => i.category === key).length}
            </span>
          </button>
        ))}
      </div>

      {/* Category heading */}
      <div className="mb-8">
        <h2 className="heading-display text-2xl lg:text-3xl text-charcoal-900">
          {categories.find((c) => c.key === active)?.label}
        </h2>
        <div className="mt-2 w-12 h-0.5 bg-ember-500 rounded-full" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
