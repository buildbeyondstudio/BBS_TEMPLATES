import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useRef } from "react";
import { useInView } from "framer-motion";
import data from "../data/data.json";

export default function MapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const mapData = data.map;

  return (
    <section
      id="map"
      ref={ref}
      className="w-full bg-brand-cream py-12 md:py-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-3">
            <MapPin size={24} className="text-brand-green" strokeWidth={1.5} />
            <h2 className="font-futura font-bold text-brand-green text-2xl md:text-3xl">
              {mapData.heading}
            </h2>
          </div>
          <a
            href={mapData.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-futura font-bold text-xs uppercase tracking-widest text-brand-cream bg-brand-green px-5 py-2.5 rounded-lg hover:bg-brand-green-dark transition-all duration-300 hidden sm:block"
          >
            {mapData.directionButtonLabel}
          </a>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="w-full h-[280px] md:h-[320px] rounded-2xl overflow-hidden shadow-lg border-2 border-brand-green/20 group relative"
        >
          <iframe
            src={mapData.embedMap}
            className="w-full h-full"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        {/* Get Directions Mobile Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-6 sm:hidden"
        >
          <a
            href={mapData.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full font-futura font-bold text-sm uppercase tracking-widest text-brand-cream bg-brand-green px-5 py-3 rounded-lg hover:bg-brand-green-dark transition-all duration-300 flex items-center justify-center"
          >
            {mapData.directionButtonLabel}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
