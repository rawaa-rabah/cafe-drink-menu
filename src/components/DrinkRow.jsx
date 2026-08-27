import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const textVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, delay: i * 0.12 + 0.3 },
  }),
};

export default function DrinkRow({ drink, reverse = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // الصورة بتتحرك ببطء أكتر من الصفحة (إحساس العمق)
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <Link
      to={`/drink/${drink.id}`}
      ref={ref}
      className="relative flex items-center py-6 group"
    >
      {/* الصورة الكبيرة المسيطرة */}
      <div
        className={`relative w-full md:w-[68%] aspect-[3/4] md:aspect-[4/5] rounded-2xl overflow-hidden ${
          reverse ? "md:mr-0 md:ml-auto" : ""
        }`}
      >
        <motion.div style={{ y }} className="absolute inset-[-8%] w-[116%] h-[116%]">
          {drink.image ? (
            <img
              src={drink.image}
              alt={drink.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full bg-accent/20 flex items-center justify-center text-muted text-sm">
              {drink.name}
            </div>
          )}
        </motion.div>
      </div>

      {/* كرت النص العايم فوق الصورة */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`absolute bottom-8 md:bottom-16 w-[88%] md:w-[42%] bg-cream/55 backdrop-blur-md rounded-2xl shadow-lg p-7 md:p-9 ${
          reverse ? "left-4 md:left-8" : "right-4 md:right-8"
        }`}
      >
        <h3 className="font-display text-2xl md:text-3xl text-dark mb-2">
          {drink.name}
        </h3>
        <p className="text-muted text-sm leading-relaxed mb-6">
          {drink.description}
        </p>

        <div className="space-y-3 mb-6">
          {drink.ingredients.map((ing, i) => (
            <motion.div
              key={ing}
              custom={i}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="flex items-center gap-3"
            >
              <span className="w-6 h-px bg-accent" />
              <span className="text-sm text-dark">{ing}</span>
            </motion.div>
          ))}
        </div>

        <p className="text-accent text-xl font-medium">
          ${drink.price.toFixed(2)}
        </p>
      </motion.div>
    </Link>
  );
}