import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Instagram,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Images,
} from "lucide-react";
import { getLatestPosts } from "../service/instagram.svc";

function GalleryMediaItem({ item, index, openLightbox }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const isVideo = item.media_type === "VIDEO";
  const isCarousel = item.media_type === "CAROUSEL_ALBUM";

  return (
    <motion.div
      onClick={() => openLightbox(index)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "50px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
      // whileHover={{ scale: 1.03 }}
      className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group bg-brand-cream/20"
    >
      {/* SKELETON LOADER */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-brand-green/5 animate-pulse z-0" />
      )}

      {/* RENDERING */}
      {isVideo ? (
        <video
          src={item.media_url}
          className={`w-full h-full object-cover relative z-10 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          // autoPlay
          // loop
          muted
          playsInline
          onLoadedData={() => setIsLoaded(true)}
        />
      ) : (
        <img
          src={item.display_url}
          className={`w-full h-full object-cover relative z-10 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          alt=""
          onLoad={() => setIsLoaded(true)}
        />
      )}

      {/* ICONS */}
      <div
        className={`absolute top-3 right-3 text-white z-20 pointer-events-none transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      >
        {isVideo && <Play size={20} fill="white" />}
        {isCarousel && <Images size={20} />}
      </div>

      {/* HOVER */}
      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition duration-300 z-20" />
    </motion.div>
  );
}

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [posts, setPosts] = useState([]);
  const [nextPageUrl, setNextPageUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async (url = null) => {
    setIsLoading(true);
    try {
      const data = await getLatestPosts(url);

      if (data?.data) {
        const formatted = data.data.map((item) => ({
          ...item,
          display_url:
            item.media_type === "VIDEO"
              ? item.thumbnail_url || item.media_url
              : item.media_url,
        }));

        setPosts((prev) => [...prev, ...formatted]);
        setNextPageUrl(data.paging?.next || null);
      }
    } catch (error) {
      console.error("Failed to load Instagram posts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMore = () => {
    if (nextPageUrl) {
      fetchPosts(nextPageUrl);
    }
  };

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = () => {
    setLightboxIndex((prev) => (prev === 0 ? posts.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev === posts.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <section id="gallery" className="w-full bg-white py-24 md:py-[96px]">
        <div className="max-w-[1280px] mx-auto px-6 w-full">
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <p className="font-futura font-medium text-brand-gold uppercase tracking-[0.12em] text-sm">
                Our Gallery
              </p>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-futura font-bold text-brand-green text-4xl md:text-5xl mb-6"
            >
              Moments at DOZZED
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex justify-center"
            >
              <a
                href="https://instagram.com/dozzedcoffee"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-futura text-sm uppercase tracking-widest text-brand-green hover:text-brand-gold transition-colors duration-300"
              >
                <Instagram size={18} />
                Follow @dozzedcoffee
              </a>
            </motion.div>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {posts.map((item, index) => (
              <GalleryMediaItem
                key={`${item.id}-${index}`}
                item={item}
                index={index}
                openLightbox={openLightbox}
              />
            ))}
          </div>

          {/* LOAD MORE */}
          {nextPageUrl && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="flex justify-center mb-8"
            >
              <button
                onClick={loadMore}
                disabled={isLoading}
                className="flex items-center gap-3 font-futura font-bold text-sm uppercase tracking-widest border border-brand-green text-brand-green px-8 py-3 rounded-lg hover:bg-brand-green hover:text-brand-cream transition-all duration-300 disabled:opacity-70 disabled:hover:bg-transparent disabled:hover:text-brand-green"
              >
                {isLoading ? "Loading..." : "View More"}
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black flex items-center justify-center z-50"
            onClick={closeLightbox}
          >
            {/* CLOSE */}
            <button
              className="absolute top-6 right-6 text-white"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>

            {/* PREV */}
            <button
              className="absolute left-6 text-white"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
            >
              <ChevronLeft size={40} />
            </button>

            {/* CONTENT */}
            <div
              className="w-full max-w-2xl aspect-square"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const item = posts[lightboxIndex];
                const isVideo = item.media_type === "VIDEO";

                // ✅ FIX: VIDEO handling
                if (isVideo) {
                  return (
                    <video
                      src={item.media_url}
                      autoPlay
                      loop
                      className="w-full h-full object-contain"
                    />
                  );
                }

                // IMAGE
                return (
                  <img
                    src={item.media_url}
                    className="w-full h-full object-contain"
                  />
                );
              })()}
            </div>

            {/* NEXT */}
            <button
              className="absolute right-6 text-white"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
            >
              <ChevronRight size={40} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
