import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Droplet, Coffee, Flame, UtensilsCrossed } from "lucide-react";
import data from "../data/data.json";

const iconMap = {
  coffee: Coffee,
  "utensils-crossed": UtensilsCrossed,
  flame: Flame,
  droplet: Droplet,
};

export default function FeatureStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const featuresData = data.features;

  return (
    <section
      id="features"
      ref={ref}
      className="w-full bg-brand-cream py-24 md:py-[96px]"
    >
      <div className="max-w-[1280px] mx-auto px-6 w-full">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-futura font-medium text-brand-gold uppercase tracking-[0.12em] text-sm mb-4"
          >
            {featuresData.label}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-futura font-bold text-brand-green text-4xl md:text-5xl leading-tight"
          >
            {featuresData.heading}
          </motion.h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresData.items.map((feature, index) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group bg-white rounded-2xl p-8 flex flex-col items-center text-center cursor-default transition-shadow duration-300"
                style={{
                  boxShadow: "0 4px 24px rgba(27,67,50,0.08)",
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 12px 40px rgba(27,67,50,0.18)",
                  transition: { type: "spring", stiffness: 400, damping: 25 },
                }}
              >
                {/* Icon */}
                <div className="mb-6 text-brand-gold">
                  {IconComponent && (
                    <IconComponent size={44} strokeWidth={1.2} />
                  )}
                </div>

                {/* Title */}
                <h3 className="font-futura font-bold text-brand-green text-lg uppercase tracking-wide mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p
                  className="font-futura text-sm leading-relaxed"
                  style={{ color: "#6B7280", fontWeight: 300 }}
                >
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
