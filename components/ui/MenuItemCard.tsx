import Image from "next/image";
import type { MenuItem } from "@/lib/data";

interface MenuItemCardProps {
  item: MenuItem;
  size?: "default" | "large";
}

const badgeColors = {
  Popular: "bg-ember-100 text-ember-700",
  "Chef's Pick": "bg-charcoal-900 text-white",
  New: "bg-teal-50 text-teal-700",
};

export default function MenuItemCard({ item, size = "default" }: MenuItemCardProps) {
  const isLarge = size === "large";

  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className={`relative overflow-hidden ${isLarge ? "h-64 lg:h-72" : "h-48 sm:h-52"}`}>
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes={isLarge ? "(max-width:768px) 100vw, 50vw" : "(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"}
        />
        {item.badge && (
          <div className="absolute top-3 left-3">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${badgeColors[item.badge]}`}
            >
              {item.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display font-bold text-lg text-charcoal-900 leading-snug flex-1">
            {item.name}
          </h3>
          <span className="font-display font-bold text-ember-500 text-lg flex-shrink-0">
            ${item.price}
          </span>
        </div>
        <p className="text-stone text-sm leading-relaxed flex-1">{item.description}</p>
      </div>
    </article>
  );
}
