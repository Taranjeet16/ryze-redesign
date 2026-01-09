import { motion } from "framer-motion";

const stats = [
  "2000+ CLIENTS",
  "700+ AGENCIES",
  "23+ COUNTRIES",
  "$500M+ AD SPEND MANAGED",
  "98% SATISFACTION",
  "24/7 AI OPTIMIZATION",
];

export const ScrollingBanner = () => {
  return (
    <div className="bg-primary py-4 overflow-hidden">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...stats, ...stats].map((stat, index) => (
          <span
            key={index}
            className="text-primary-foreground font-bold text-sm md:text-base flex items-center gap-4"
          >
            {stat}
            <span className="text-primary-foreground/50">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};
