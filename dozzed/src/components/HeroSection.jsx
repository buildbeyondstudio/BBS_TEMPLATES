import { motion } from "framer-motion";
import data from "../data/data.json";

export default function HeroSection() {
  const hero = data.hero;

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-brand-green flex items-center overflow-hidden"
    >
      {/* MAIN CONTENT */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 pt-24 pb-16 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* LEFT — Text */}
        <div className="w-full md:flex-1 flex flex-col items-start justify-center">
          {/* Top Label */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-futura font-medium text-brand-gold uppercase tracking-[0.15em] text-xs sm:text-sm mb-4"
          >
            {hero.label}
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-futura font-extrabold text-brand-cream uppercase leading-none tracking-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 10vw, 6rem)" }}
          >
            {hero.headline.map((line, idx) => (
              <span key={idx}>
                {typeof line === "string" ? (
                  <>
                    {line}
                    <br />
                  </>
                ) : (
                  <>
                    <span className={line.highlight ? "text-brand-gold" : ""}>
                      {line.text}
                    </span>
                    <br />
                  </>
                )}
              </span>
            ))}
          </motion.h1>

          {/* Sub Headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="font-futura font-medium italic text-brand-cream text-sm sm:text-base md:text-lg mb-8 max-w-sm"
            style={{ opacity: 0.8 }}
          >
            {hero.subheadline.split("\n").map((line, idx) => (
              <span key={idx}>
                {line}
                {idx < hero.subheadline.split("\n").length - 1 && <br />}
              </span>
            ))}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
          >
            {hero.cta.map((btn, idx) => (
              <a
                key={idx}
                href={btn.href}
                onClick={(e) => {
                  if (btn.href.startsWith("#")) {
                    handleSmoothScroll(e, btn.href);
                  }
                }}
                className={
                  btn.variant === "primary"
                    ? "font-futura font-bold text-xs sm:text-sm uppercase tracking-widest bg-brand-cream text-brand-green px-6 py-3 sm:px-8 sm:py-4 rounded-lg hover:bg-brand-gold hover:text-white transition-all duration-300 text-center"
                    : "font-futura font-bold text-xs sm:text-sm uppercase tracking-widest border-2 border-brand-cream text-brand-cream px-6 py-3 sm:px-8 sm:py-4 rounded-lg hover:border-brand-gold hover:text-brand-gold transition-all duration-300 text-center"
                }
              >
                {btn.label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Image (below text on mobile, side by side on desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, type: "spring", bounce: 0.4 }}
          className="w-full md:flex-1 relative max-w-sm mx-auto md:max-w-md mt-4 md:mt-0"
        >
          {/* Image Container */}
          <div
            className="relative rounded-2xl overflow-hidden w-[97%]"
            style={{ boxShadow: "0 25px 60px rgba(0,0,0,0.5)" }}
          >
            {/* Hero Image */}
            <div className="w-full aspect-[4/5] flex items-center justify-center">
              <img
                src={hero.image}
                className="w-full object-cover"
                alt={hero.imageAlt}
              />
            </div>
            <div className="absolute inset-0 bg-brand-green opacity-10" />
          </div>

          {/* Floating Badges */}
          {hero.badges.map((badge, idx) => (
            <motion.div
              key={idx}
              initial={{ rotate: idx === 0 ? -5 : 3 }}
              animate={{ y: [0, idx === 0 ? -10 : -15, 0] }}
              transition={{
                duration: idx === 0 ? 4 : 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: idx === 0 ? 0 : 1,
              }}
              className={`absolute font-futura font-extrabold text-xs uppercase tracking-widest px-4 py-2 rounded-full shadow-lg ${
                badge.position === "bottom-left"
                  ? "-bottom-4 -left-4"
                  : "-top-4 -right-4"
              } bg-${badge.bgColor} text-${badge.textColor}`}
            >
              {badge.text}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div
        className="absolute bottom-0 left-0 w-full h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(27,67,50,0.4))",
        }}
      />
    </section>
  );
}
