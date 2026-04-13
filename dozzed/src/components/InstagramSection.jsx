import { motion } from "framer-motion";
import { Instagram, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const HANDLE = "dozzedcoffee";
const IG_URL = `https://www.instagram.com/${HANDLE}/`;

/*
  Instagram's /embed/ iframe sends resize PostMessages.
  Format can be either:
    {"type":"MEASURE","details":{"height":N}}   ← older format
    {"type":"RESIZE","details":{"height":N}}    ← current format
    {"action":"resize","data":{"height":N}}     ← some variants
  We listen for all of them. While waiting, we show a skeleton
  with a sensible starting height that closes to the real height
  once the message fires.
*/

// Reasonable starting heights per breakpoint (will snap to real value)
function getDefaultH() {
  if (typeof window === "undefined") return 660;
  if (window.innerWidth <= 480) return 480;
  if (window.innerWidth <= 768) return 560;
  return 660;
}

export default function InstagramSection() {
  const [iframeH, setIframeH] = useState(getDefaultH);
  const [isLoaded, setIsLoaded] = useState(false);
  const iframeRef = useRef(null);
  const latestH = useRef(getDefaultH());

  /* ── Listen to every postMessage from instagram embed ── */
  useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      try {
        const d = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        // Try every known shape
        const h = d?.details?.height ?? d?.data?.height ?? d?.height;
        if (h && Number(h) > 80) {
          const clamped = Math.ceil(Number(h));
          if (Math.abs(clamped - latestH.current) > 2) {
            latestH.current = clamped;
            setIframeH(clamped);
          }
        }
      } catch (e2) {
        void e2;
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  /* ── Fallback: read scrollHeight from iframe contentDocument on load ── */
  const onIframeLoad = () => {
    setIsLoaded(true);
    try {
      const doc = iframeRef.current?.contentDocument;
      if (doc?.body?.scrollHeight > 80) {
        const h = doc.body.scrollHeight;
        latestH.current = h;
        setIframeH(h);
      }
    } catch (err) {
      // cross-origin — ignore, rely on postMessage
      void err;
    }
  };

  return (
    <section
      id="instagram"
      className="w-full bg-white py-12 md:py-20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 w-full">
        {/* ── HEADER ──────────────────────────────────────── */}
        <div className="text-center mb-8 md:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <span className="inline-block w-6 h-px bg-brand-gold" />
            <p className="font-futura font-medium text-brand-gold uppercase tracking-[0.15em] text-xs">
              Follow Along
            </p>
            <span className="inline-block w-6 h-px bg-brand-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="font-futura font-bold text-brand-green text-3xl sm:text-4xl md:text-[2.75rem] leading-tight mb-3"
          >
            We&apos;re on Instagram
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="font-futura text-brand-green/55 text-sm sm:text-[15px] max-w-sm mx-auto mb-5"
          >
            Catch our latest brews, vibes &amp; moments — live from the café.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex justify-center"
          >
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-futura font-bold text-xs uppercase tracking-widest text-brand-cream bg-brand-green px-5 py-2.5 rounded-lg hover:bg-brand-gold transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <Instagram size={14} className="shrink-0" />@{HANDLE}
              <ExternalLink
                size={11}
                className="shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
              />
            </a>
          </motion.div>
        </div>

        {/* ── EMBED ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full rounded-2xl border border-brand-gold/10 bg-brand-cream/20"
          style={{
            overflow: "hidden",
            lineHeight: 0,
            /* height is tightly controlled — no extra padding inside */
            height: `${iframeH}px`,
            transition: "height 0.4s ease",
          }}
        >
          {/* Skeleton shimmer shown until iframe fires onLoad */}
          {!isLoaded && (
            <div
              className="absolute inset-0 bg-gradient-to-br from-brand-cream/60 to-white animate-pulse"
              style={{ borderRadius: "inherit" }}
            />
          )}
          <iframe
            ref={iframeRef}
            title="DOZZED Instagram Feed"
            src={`https://www.instagram.com/${HANDLE}/embed/`}
            width="100%"
            height={iframeH}
            onLoad={onIframeLoad}
            style={{
              border: "none",
              display: "block",
              width: "100%",
              overflow: "hidden",
            }}
            scrolling="no"
            allowTransparency
            allow="encrypted-media"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
