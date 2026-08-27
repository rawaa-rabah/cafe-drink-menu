import { useState } from "react";
import { drinks, categories } from "../data/drinks";
import DrinkRow from "../components/DrinkRow";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredDrinks =
    activeCategory === "all"
      ? drinks
      : drinks.filter((d) => d.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* عنوان الصفحة */}
      <div className="text-center mb-12">
        <p className="text-xs tracking-[0.3em] uppercase text-muted mb-3">
          Our Menu
        </p>
        <h1 className="font-display text-3xl md:text-5xl text-dark">
          Explore Our Drinks
        </h1>
      </div>

      {/* فلتر التصنيفات */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
        <button
          onClick={() => setActiveCategory("all")}
          className={`text-sm px-5 py-2 rounded-full border transition-colors ${
            activeCategory === "all"
              ? "bg-dark text-cream border-dark"
              : "border-accent/30 text-muted hover:border-dark"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`text-sm px-5 py-2 rounded-full border transition-colors ${
              activeCategory === cat.id
                ? "bg-dark text-cream border-dark"
                : "border-accent/30 text-muted hover:border-dark"
            }`}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* قائمة المشروبات (زجزاج) */}
      <div className="space-y-6 md:space-y-10">
        {filteredDrinks.length > 0 ? (
          filteredDrinks.map((drink, index) => (
            <DrinkRow key={drink.id} drink={drink} reverse={index % 2 !== 0} />
          ))
        ) : (
          <p className="text-center text-muted py-16">
            No drinks in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}