import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Coffee, MapPin, Store } from "lucide-react";
import data from "../data/data.json";

const iconMap = {
  coffee: Coffee,
  "map-pin": MapPin,
  store: Store,
};

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const aboutData = data.about;

  return (
    <section
      id="about"
      ref={ref}
      className="w-full bg-brand-cream py-24 md:py-[96px]"
    >
      <div className="max-w-[1280px] mx-auto px-6 w-full">
        {/* TWO COLUMN LAYOUT */}
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* LEFT — Content */}
          <div className="flex-1 flex flex-col items-start">
            {/* Label */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-futura font-medium text-brand-gold uppercase tracking-[0.12em] text-sm mb-4"
            >
              {aboutData.label}
            </motion.p>

            {/* H2 Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-futura font-bold text-brand-green text-4xl md:text-5xl mb-6 leading-tight"
            >
              {aboutData.heading.split("\n").map((line, idx) => (
                <span key={idx}>
                  {line}
                  {idx < aboutData.heading.split("\n").length - 1 && <br />}
                </span>
              ))}
            </motion.h2>

            {/* Body Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-futura font-medium text-brand-charcoal text-base leading-relaxed mb-8 space-y-4"
            >
              {aboutData.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 mb-10 w-full"
            >
              {aboutData.stats.map((stat, index) => {
                const IconComponent = iconMap[stat.icon];
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="flex flex-col items-start gap-2"
                  >
                    <div className="mb-2">
                      {IconComponent && (
                        <IconComponent
                          size={32}
                          strokeWidth={1.5}
                          className="text-brand-green"
                        />
                      )}
                    </div>
                    <p className="font-futura font-bold text-brand-green text-sm uppercase tracking-wide">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTA Button */}
            <motion.a
              href={aboutData.cta.href}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="font-futura font-bold text-sm uppercase tracking-widest bg-brand-green text-brand-cream px-8 py-4 rounded-lg hover:bg-brand-green-dark transition-all duration-300"
            >
              {aboutData.cta.label}
            </motion.a>
          </div>

          {/* RIGHT — Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 relative w-full max-w-lg mx-auto"
          >
            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* Top Images */}
              {aboutData.images.slice(0, 2).map((image, idx) => (
                <motion.div
                  key={idx}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`rounded-2xl overflow-hidden aspect-square relative ${idx === 1 ? "mt-8" : ""}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}

              {/* Bottom — Wide Image */}
              {aboutData.images[2] && (
                <motion.div
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="col-span-2 rounded-2xl overflow-hidden relative"
                  style={{ height: "180px" }}
                >
                  <img
                    src={aboutData.images[2].src}
                    alt={aboutData.images[2].alt}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              )}
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ rotate: -4 }}
              animate={isInView ? { y: [0, -10, 0] } : {}}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute -bottom-5 -right-5 bg-brand-green text-brand-cream font-futura font-extrabold text-xs uppercase tracking-widest px-5 py-2 rounded-full shadow-lg"
            >
              Est. 2024
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
