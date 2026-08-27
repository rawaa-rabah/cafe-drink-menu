import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, Pencil } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const bases = [
  { id: "milk", label: "Milk", price: 3.0 },
  { id: "matcha", label: "Matcha", price: 3.5 },
  { id: "coffee", label: "Coffee", price: 3.25 },
  { id: "tea", label: "Tea", price: 2.75 },
];

const flavors = [
  { id: "vanilla", label: "Vanilla", price: 0.5 },
  { id: "strawberry", label: "Strawberry", price: 0.75 },
  { id: "caramel", label: "Caramel", price: 0.75 },
  { id: "chocolate", label: "Chocolate", price: 0.75 },
];

const toppings = [
  { id: "whipped-cream", label: "Whipped Cream", price: 0.5 },
  { id: "foam", label: "Foam", price: 0.5 },
  { id: "pearls", label: "Pearls", price: 0.75 },
  { id: "cinnamon", label: "Cinnamon", price: 0.25 },
];

const steps = ["base", "flavor", "toppings"];

export default function BuildYourOwn() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selected, setSelected] = useState({ base: null, flavor: null, toppings: [] });
  const [customText, setCustomText] = useState({ base: "", flavor: "", toppings: "" });
  const [showCustomInput, setShowCustomInput] = useState({ base: false, flavor: false, toppings: false });
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const currentStep = steps[stepIndex];

  const toggleTopping = (id) => {
    setSelected((prev) => ({
      ...prev,
      toppings: prev.toppings.includes(id)
        ? prev.toppings.filter((t) => t !== id)
        : [...prev.toppings, id],
    }));
  };

  const selectOption = (type, id) => {
    setSelected((prev) => ({ ...prev, [type]: id }));
  };

  const openCustomInput = (type) => {
    const isOpen = showCustomInput[type];
    setShowCustomInput((prev) => ({ ...prev, [type]: !isOpen }));
    if (type !== "toppings") {
      setSelected((prev) => ({ ...prev, [type]: !isOpen ? "custom" : null }));
    }
  };

  const handleCustomTextChange = (type, value) => {
    setCustomText((prev) => ({ ...prev, [type]: value }));
  };

  const canGoNext = () => {
    if (currentStep === "base") {
      if (selected.base === "custom") return customText.base.trim().length > 0;
      return !!selected.base;
    }
    if (currentStep === "flavor") {
      if (selected.flavor === "custom") return customText.flavor.trim().length > 0;
      return !!selected.flavor;
    }
    return true;
  };

  const total = () => {
    let sum = 0;
    const b = bases.find((x) => x.id === selected.base);
    const f = flavors.find((x) => x.id === selected.flavor);
    if (b) sum += b.price;
    if (f) sum += f.price;
    selected.toppings.forEach((tId) => {
      const t = toppings.find((x) => x.id === tId);
      if (t) sum += t.price;
    });
    return sum;
  };

  const baseLabel = () =>
    selected.base === "custom" ? customText.base || "Custom Base" : bases.find((x) => x.id === selected.base)?.label;

  const flavorLabel = () =>
    selected.flavor === "custom" ? customText.flavor || "Custom Flavor" : flavors.find((x) => x.id === selected.flavor)?.label;

  const toppingLabels = () => {
    const list = selected.toppings.map((t) => toppings.find((x) => x.id === t)?.label).filter(Boolean);
    if (showCustomInput.toppings && customText.toppings) list.push(customText.toppings);
    return list;
  };

  const drinkName = () => {
    const f = flavorLabel();
    const b = baseLabel();
    if (f && b) return `${f} ${b}`;
    if (b) return b;
    return "Your Drink";
  };

  const handleAddToCart = () => {
    const customDrink = {
      id: `custom-${Date.now()}`,
      name: drinkName(),
      price: total(),
      image: null,
      ingredients: [baseLabel(), flavorLabel(), ...toppingLabels()].filter(Boolean),
    };
    addToCart(customDrink);
    navigate("/cart");
  };

  const renderOptions = () => {
    const list = currentStep === "base" ? bases : currentStep === "flavor" ? flavors : toppings;
    const isCustomOpen = showCustomInput[currentStep];

    return (
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {list.map((opt) => {
          const isSelected =
            currentStep === "toppings"
              ? selected.toppings.includes(opt.id)
              : selected[currentStep] === opt.id;

          return (
            <button
              key={opt.id}
              onClick={() =>
                currentStep === "toppings"
                  ? toggleTopping(opt.id)
                  : selectOption(currentStep, opt.id)
              }
              className={`relative flex flex-col items-center justify-center gap-2 aspect-square rounded-2xl border transition-all duration-300 ${
                isSelected
                  ? "border-dark bg-dark text-cream"
                  : "border-accent/30 bg-card text-dark hover:border-accent"
              }`}
            >
              {isSelected && (
                <span className="absolute top-2 right-2 bg-accent rounded-full p-1">
                  <Check size={12} className="text-cream" />
                </span>
              )}
              <span className="text-sm font-medium">{opt.label}</span>
              <span className={`text-xs ${isSelected ? "text-cream/70" : "text-muted"}`}>
                +${opt.price.toFixed(2)}
              </span>
            </button>
          );
        })}

        {/* كرت Other */}
        {!isCustomOpen ? (
          <button
            onClick={() => openCustomInput(currentStep)}
            className="relative flex flex-col items-center justify-center gap-2 aspect-square rounded-2xl border border-dashed border-accent/40 bg-card text-muted hover:border-accent hover:text-dark transition-all duration-300"
          >
            <Pencil size={18} />
            <span className="text-sm font-medium">Other</span>
            <span className="text-xs">Type your own</span>
          </button>
        ) : (
          <div className="col-span-2 md:col-span-2 aspect-square md:aspect-auto flex flex-col justify-center rounded-2xl border border-dark bg-dark p-4 relative">
            <button
              onClick={() => openCustomInput(currentStep)}
              className="absolute top-3 right-3 text-cream/50 hover:text-cream text-xs"
            >
              ✕
            </button>
            <label className="text-cream/70 text-[10px] tracking-wider uppercase mb-2">
              Your own {currentStep}
            </label>
            <textarea
              autoFocus
              value={customText[currentStep]}
              onChange={(e) => handleCustomTextChange(currentStep, e.target.value)}
              placeholder="Type anything you'd like..."
              rows={3}
              className="w-full bg-transparent text-cream text-sm placeholder:text-cream/40 outline-none resize-none"
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 md:py-16">
      <div className="text-center mb-10">
        <p className="text-xs tracking-[0.3em] uppercase text-muted mb-3">
          Make It Yours
        </p>
        <h1 className="font-display text-3xl md:text-4xl text-dark">
          Build Your Own Drink
        </h1>
      </div>

      <div className="flex items-center justify-center gap-3 mb-12">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-colors ${
                i <= stepIndex ? "bg-dark text-cream" : "bg-card text-muted border border-accent/30"
              }`}
            >
              {i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className={`w-10 h-px ${i < stepIndex ? "bg-dark" : "bg-accent/30"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="bg-card rounded-2xl p-6 mb-10 text-center">
        <p className="text-xs tracking-[0.2em] uppercase text-muted mb-2">
          Your Drink
        </p>
        <p className="font-display text-2xl text-dark mb-1">{drinkName()}</p>
        <p className="text-sm text-muted mb-3">
          {[baseLabel(), flavorLabel(), ...toppingLabels()].filter(Boolean).join(" + ") ||
            "Start choosing below"}
        </p>
        <p className="text-accent text-lg font-medium">${total().toFixed(2)}</p>
      </div>

      <h2 className="text-center font-display text-xl text-dark mb-6 capitalize">
        {currentStep === "base" && "Choose Your Base"}
        {currentStep === "flavor" && "Pick a Flavor"}
        {currentStep === "toppings" && "Add Toppings"}
      </h2>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderOptions()}
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between mt-12">
        <button
          onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
          disabled={stepIndex === 0}
          className={`flex items-center gap-2 text-sm px-6 py-3 rounded-full border transition-colors ${
            stepIndex === 0
              ? "opacity-0 pointer-events-none"
              : "border-accent/30 text-muted hover:border-dark hover:text-dark"
          }`}
        >
          <ArrowLeft size={16} />
          Back
        </button>

        {stepIndex < steps.length - 1 ? (
          <button
            onClick={() => canGoNext() && setStepIndex((i) => i + 1)}
            disabled={!canGoNext()}
            className={`flex items-center gap-2 text-sm px-6 py-3 rounded-full transition-all ${
              canGoNext()
                ? "bg-dark text-cream hover:scale-105"
                : "bg-accent/20 text-muted cursor-not-allowed"
            }`}
          >
            Next
            <ArrowRight size={16} />
          </button>
        ) : (
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-dark text-cream text-sm px-7 py-3.5 rounded-full hover:scale-105 transition-transform"
          >
            Add to Cart
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}