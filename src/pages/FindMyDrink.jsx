import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { drinks } from "../data/drinks";
import { useCart } from "../context/CartContext";

const questions = [
  {
    id: "feeling",
    title: "What do you feel like?",
    options: [
      { id: "energy", label: "I need energy", emoji: "⚡" },
      { id: "relaxing", label: "Something relaxing", emoji: "🌿" },
      { id: "fruity", label: "Something fruity", emoji: "🍓" },
      { id: "refreshing", label: "Something refreshing", emoji: "🧊" },
    ],
  },
  {
    id: "sweetness",
    title: "How sweet do you like it?",
    options: [
      { id: "low", label: "Low", emoji: "○" },
      { id: "medium", label: "Medium", emoji: "◐" },
      { id: "high", label: "High", emoji: "●" },
    ],
  },
  {
    id: "coffee",
    title: "Coffee?",
    options: [
      { id: "yes", label: "Yes", emoji: "☕" },
      { id: "no", label: "No", emoji: "🚫" },
      { id: "surprise", label: "Surprise me", emoji: "✨" },
    ],
  },
];

function scoreDrink(drink, answers) {
  let score = 0;
  let max = 0;

  // feeling → category
  const feelingMap = {
    energy: "coffee",
    relaxing: "matcha",
    fruity: "smoothie",
    refreshing: "cold",
  };
  max += 3;
  if (feelingMap[answers.feeling] === drink.category) score += 3;

  // sweetness closeness
  max += 2;
  const sweetTarget = { low: 1.5, medium: 3, high: 4.5 }[answers.sweetness];
  const diff = Math.abs(drink.sweetness - sweetTarget);
  score += Math.max(0, 2 - diff);

  // coffee preference
  max += 2;
  if (answers.coffee === "yes") {
    score += drink.caffeine >= 3 ? 2 : 0;
  } else if (answers.coffee === "no") {
    score += drink.caffeine <= 1 ? 2 : 0.5;
  } else {
    score += 1; // surprise me - محايد
  }

  return { score, max };
}

function findBestMatch(answers) {
  let best = null;
  let bestPercent = -1;

  drinks.forEach((drink) => {
    const { score, max } = scoreDrink(drink, answers);
    const percent = Math.round((score / max) * 100);
    if (percent > bestPercent) {
      bestPercent = percent;
      best = drink;
    }
  });

  // نخلي النسبة تبين بإحساس واقعي (75-98%) بدل أرقام غريبة
  const displayPercent = Math.min(98, Math.max(75, bestPercent));
  return { drink: best, percent: displayPercent };
}

export default function FindMyDrink() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const currentQuestion = questions[stepIndex];

  const handleAnswer = (optionId) => {
    const newAnswers = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(newAnswers);

    if (stepIndex < questions.length - 1) {
      setTimeout(() => setStepIndex((i) => i + 1), 250);
    } else {
      setTimeout(() => setResult(findBestMatch(newAnswers)), 250);
    }
  };

  const reset = () => {
    setStepIndex(0);
    setAnswers({});
    setResult(null);
    setAdded(false);
  };

  const handleAdd = () => {
    if (!result) return;
    addToCart(result.drink);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  // ------- نتيجة -------
  if (result) {
    const { drink, percent } = result;
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <Sparkles size={24} className="mx-auto text-accent mb-3" />
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-2">
            Your Match
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-dark">
            {drink.name}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col md:flex-row gap-8 md:gap-12 items-center"
        >
          <div className="w-full md:w-[50%] aspect-[4/5] rounded-2xl overflow-hidden bg-accent/20">
            {drink.image ? (
              <img
                src={drink.image}
                alt={drink.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted text-sm">
                {drink.name}
              </div>
            )}
          </div>

          <div className="w-full md:w-[50%]">
            <div className="inline-flex items-center gap-2 bg-dark text-cream text-xs px-4 py-1.5 rounded-full mb-4">
              <Sparkles size={12} className="text-accent" />
              {percent}% Match
            </div>

            <p className="text-muted text-sm leading-relaxed mb-5">
              {drink.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {drink.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="bg-card border border-accent/40 text-muted text-xs px-3 py-1.5 rounded-full"
                >
                  {ing}
                </span>
              ))}
            </div>

            <p className="text-accent text-xl font-medium mb-6">
              ${drink.price.toFixed(2)}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleAdd}
                className={`flex items-center gap-2 text-sm px-6 py-3 rounded-full transition-all duration-300 ${
                  added ? "bg-green-700 text-cream" : "bg-dark text-cream hover:scale-105"
                }`}
              >
                {added ? "Added ✓" : "Add to Cart"}
              </button>
              <Link
                to={`/drink/${drink.id}`}
                className="flex items-center gap-2 border border-dark text-dark text-sm px-6 py-3 rounded-full hover:bg-dark hover:text-cream transition-colors"
              >
                View Details
              </Link>
              <button
                onClick={reset}
                className="flex items-center gap-2 text-muted text-sm px-4 py-3 hover:text-dark transition-colors"
              >
                <RotateCcw size={14} />
                Try Again
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // ------- الأسئلة -------
  return (
    <div className="max-w-2xl mx-auto px-6 py-16 md:py-24">
      {/* Progress bar */}
      <div className="flex gap-2 mb-14">
        {questions.map((q, i) => (
          <div
            key={q.id}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i <= stepIndex ? "bg-dark" : "bg-accent/20"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-3">
            Question {stepIndex + 1} of {questions.length}
          </p>
          <h1 className="font-display text-2xl md:text-3xl text-dark mb-10">
            {currentQuestion.title}
          </h1>

          <div className="grid grid-cols-2 gap-4">
            {currentQuestion.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleAnswer(opt.id)}
                className={`flex flex-col items-center justify-center gap-3 aspect-square rounded-2xl border transition-all duration-300 ${
                  answers[currentQuestion.id] === opt.id
                    ? "border-dark bg-dark text-cream"
                    : "border-accent/30 bg-card text-dark hover:border-accent hover:scale-[1.03]"
                }`}
              >
                <span className="text-2xl">{opt.emoji}</span>
                <span className="text-sm font-medium">{opt.label}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}