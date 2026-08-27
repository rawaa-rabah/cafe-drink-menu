import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import { useState } from "react";
import { drinks } from "../data/drinks";
import { useCart } from "../context/CartContext";

export default function DrinkDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const drink = drinks.find((d) => d.id === Number(id));
  const [added, setAdded] = useState(false);

  if (!drink) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-muted mb-4">Drink not found.</p>
        <Link to="/menu" className="text-accent underline">
          Back to Menu
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(drink);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 md:py-16">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-dark transition-colors mb-8"
      >
        <ArrowLeft size={16} />
        Back to Menu
      </button>

      <div className="flex flex-col md:flex-row gap-10 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-[55%] aspect-[4/5] rounded-2xl overflow-hidden"
        >
          {drink.image ? (
            <img
              src={drink.image}
              alt={drink.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-accent/20 flex items-center justify-center text-muted text-sm">
              {drink.name}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full md:w-[45%]"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-3">
            {drink.category}
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-dark mb-3">
            {drink.name}
          </h1>
          <p className="text-muted text-sm leading-relaxed mb-6">
            {drink.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {drink.ingredients.map((ing) => (
              <span
                key={ing}
                className="bg-card border border-accent/40 text-muted text-xs px-3 py-1.5 rounded-full"
              >
                {ing}
              </span>
            ))}
          </div>

          <div className="bg-card rounded-xl p-5 mb-8 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs tracking-wide uppercase text-muted">
                Sweetness
              </span>
              <span className="text-accent text-sm tracking-widest">
                {"●".repeat(drink.sweetness)}
                {"○".repeat(5 - drink.sweetness)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs tracking-wide uppercase text-muted">
                Caffeine
              </span>
              <span className="text-accent text-sm tracking-widest">
                {"●".repeat(drink.caffeine)}
                {"○".repeat(5 - drink.caffeine)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs tracking-wide uppercase text-muted">
                Calories
              </span>
              <span className="text-dark text-sm font-medium">
                {drink.calories} kcal
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-medium text-accent">
              ${drink.price.toFixed(2)}
            </span>
            <button
              onClick={handleAdd}
              className={`flex items-center gap-2 text-sm px-7 py-3.5 rounded-full transition-all duration-300 ${
                added ? "bg-green-700 text-cream" : "bg-dark text-cream hover:scale-105"
              }`}
            >
              {added ? (
                <>
                  <Check size={16} /> Added
                </>
              ) : (
                "Add to Cart"
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}