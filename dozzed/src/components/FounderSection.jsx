import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import data from "../data/data.json";

export default function FounderSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const founderData = data.founder;

  return (
    <section
      id="founder"
      ref={ref}
      className="w-full bg-brand-green py-24 md:py-[96px] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 w-full">
        {/* TWO COLUMN LAYOUT */}
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* LEFT — Founder Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={
              isInView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}
            }
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex-1 relative w-full max-w-md mx-auto"
          >
            {/* Photo Container */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-2xl overflow-hidden w-full"
              style={{
                boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
              }}
            >
              {/* Placeholder until real founder photo is provided */}
              <div
                className="w-full flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(160deg, #0F2B1F 0%, #15402D 40%, #2D6A4F 100%)",
                  aspectRatio: "3/4",
                }}
              >
                <img
                  src={founderData.image}
                  className="object-cover w-full"
                  alt={founderData.imageAlt}
                />
              </div>

              {/* Bottom gradient fade */}
              <div
                className="absolute bottom-0 left-0 w-full h-32 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent, #15402D)",
                }}
              />
            </motion.div>
          </motion.div>

          {/* RIGHT — Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 flex flex-col items-start justify-center"
          >
            {/* Label */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="font-futura font-medium text-brand-cream uppercase tracking-[0.12em] text-sm mb-4"
              style={{ opacity: 0.7 }}
            >
              {founderData.label}
            </motion.p>

            {/* Founder Name */}
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="font-futura font-extrabold text-brand-cream uppercase leading-none tracking-tight text-5xl md:text-6xl lg:text-7xl mb-6"
            >
              {founderData.name.map((namePart, idx) => (
                <span key={idx}>
                  {typeof namePart === "string" ? (
                    <>
                      {namePart}
                      <br />
                    </>
                  ) : (
                    <>
                      <span
                        className={namePart.highlight ? "text-brand-gold" : ""}
                      >
                        {namePart.text}
                      </span>
                      <br />
                    </>
                  )}
                </span>
              ))}
            </motion.h2>

            {/* Body Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="font-futura font-medium text-brand-cream text-base leading-relaxed mb-8 space-y-4"
              style={{ opacity: 0.85 }}
            >
              {founderData.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Identity Pills */}
            <div className="flex flex-wrap gap-3">
              {founderData.identities.map((pill, index) => (
                <motion.div
                  key={pill}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{
                    duration: 0.4,
                    delay: 0.7 + index * 0.15,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className="group border-2 border-brand-cream text-brand-cream font-futura font-extrabold text-xs uppercase tracking-widest px-5 py-2 rounded-full cursor-default hover:bg-brand-cream hover:text-brand-green transition-all duration-300"
                >
                  {pill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
