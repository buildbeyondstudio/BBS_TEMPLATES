import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerSrc from "pdfjs-dist/build/pdf.worker.min.js?url";

// Set worker source globally using Vite's ?url import feature to ensure it is bundled correctly by Vercel.
// We are using the stable v3 of pdfjs to avoid the iOS 'getOrInsertComputed' bleeding-edge error
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerSrc;

export default function Menu() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pageImages, setPageImages] = useState({});
  const [menuPages, setMenuPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Handle Responsive Layout
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check and event listener
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Ensure index stays valid when resizing between mobile/desktop
  useEffect(() => {
    if (!isMobile && currentIndex % 2 !== 0) {
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  }, [isMobile, currentIndex]);

  // Load and render PDF pages
  useEffect(() => {
    const renderPdfPages = async () => {
      try {
        // The previous mobile-specific fetch was causing worker version mismatches.
        // We can safely use the URL directly for all screen sizes.
        const pdfUrl = "/menu/menu.pdf";
        const pdf = await pdfjsLib.getDocument(pdfUrl).promise;
        const images = {};
        const pages = [];

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          const viewport = page.getViewport({ scale: 2 });

          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");
          canvas.width = viewport.width;
          canvas.height = viewport.height;

          await page.render({
            canvasContext: context,
            viewport: viewport,
          }).promise;

          images[pageNum] = canvas.toDataURL("image/png");

          pages.push({
            id: pageNum,
            alt: `DOZZED Menu Page ${pageNum}`,
            label: `Page ${pageNum}`,
          });
        }

        setMenuPages(pages);
        setPageImages(images);
        setLoading(false);
      } catch (err) {
        console.error("Error rendering PDF:", err);
        setError(`Failed to load menu PDF: ${err?.message || "Unknown error"}`);
        setLoading(false);
      }
    };

    // Small delay to ensure worker is ready
    const timer = setTimeout(renderPdfPages, 100);
    return () => clearTimeout(timer);
  }, [isMobile]);

  const itemsPerPage = isMobile ? 1 : 2;

  const prevPage = () => {
    setCurrentIndex((prev) => {
      if (prev - itemsPerPage < 0) {
        return Math.max(0, menuPages.length - itemsPerPage);
      }
      return prev - itemsPerPage;
    });
  };

  const nextPage = () => {
    setCurrentIndex((prev) => {
      if (prev + itemsPerPage >= menuPages.length) return 0;
      return prev + itemsPerPage;
    });
  };

  const leftPageNum = currentIndex + 1;
  const rightPageNum = currentIndex + 2;

  return (
    <>
      {/* Added pb-16 md:pb-0 to prevent mobile sticky bar from covering content */}
      <div className="min-h-screen bg-brand-cream pb-16 md:pb-0">
        {/* MENU PAGE HEADER */}
        <div className="w-full bg-[#15402D] pt-32 pb-16 text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-futura font-medium text-brand-gold uppercase tracking-[0.12em] text-sm mb-4"
          >
            What We Serve
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-futura font-extrabold text-brand-cream uppercase text-5xl md:text-7xl lg:text-8xl leading-none mb-6"
          >
            Our Menu
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-futura font-medium italic text-brand-cream text-base md:text-xl"
            style={{ opacity: 0.8 }}
          >
            House-Roasted. Freshly Crafted. Always Honest.
          </motion.p>
        </div>

        {/* MENU BOOK VIEW */}
        <div className="w-full bg-brand-cream py-8 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-16 lg:px-24">
            {error && (
              <div className="text-center py-8 px-6 bg-red-100 rounded-lg">
                <p className="text-red-700">{error}</p>
              </div>
            )}

            {loading && (
              <div className="text-center py-32 flex flex-col items-center justify-center space-y-4">
                <div className="w-8 h-8 border-4 border-brand-green border-t-transparent rounded-full animate-spin"></div>
                <p className="font-futura text-brand-green text-lg animate-pulse">
                  Loading menu...
                </p>
              </div>
            )}

            {!loading && !error && menuPages.length > 0 && (
              <>
                {/* Book Container */}
                <div className="relative group">
                  {/* Pages Container */}
                  <div className="perspective flex gap-4 md:gap-6 justify-center items-center min-h-[400px] md:min-h-[600px]">
                    <AnimatePresence mode="popLayout">
                      {/* LEFT/SINGLE PAGE */}
                      {pageImages[leftPageNum] && (
                        <motion.div
                          key={`page-${leftPageNum}`}
                          initial={{ opacity: 0, rotateY: -90, scale: 0.9 }}
                          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                          exit={{ opacity: 0, rotateY: 90, scale: 0.9 }}
                          transition={{ duration: 0.5, ease: "easeInOut" }}
                          className="flex-1 flex justify-center w-full"
                          style={{ perspective: "1000px" }}
                        >
                          <div
                            className="rounded-xl md:rounded-xl overflow-hidden shadow-2xl w-[80%] max-w-2xl bg-white"
                            style={{
                              boxShadow: "0 10px 40px rgba(27,67,50,0.15)",
                            }}
                          >
                            <img
                              src={pageImages[leftPageNum]}
                              alt={`Page ${leftPageNum}`}
                              className="w-full h-auto object-contain"
                            />
                          </div>
                        </motion.div>
                      )}

                      {/* RIGHT PAGE (DESKTOP ONLY) */}
                      {!isMobile &&
                        rightPageNum <= menuPages.length &&
                        pageImages[rightPageNum] && (
                          <motion.div
                            key={`page-${rightPageNum}`}
                            initial={{ opacity: 0, rotateY: 90, scale: 0.9 }}
                            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                            exit={{ opacity: 0, rotateY: -90, scale: 0.9 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="flex-1 flex justify-center w-full"
                            style={{ perspective: "1000px" }}
                          >
                            <div
                              className="rounded-xl md:rounded-xl overflow-hidden shadow-2xl w-[80%] max-w-2xl bg-white"
                              style={{
                                boxShadow: "0 10px 40px rgba(27,67,50,0.15)",
                              }}
                            >
                              <img
                                src={pageImages[rightPageNum]}
                                alt={`Page ${rightPageNum}`}
                                className="w-full h-auto object-contain"
                              />
                            </div>
                          </motion.div>
                        )}
                    </AnimatePresence>
                  </div>

                  {/* Navigation Buttons */}
                  <button
                    onClick={prevPage}
                    className="absolute -left-2 md:-left-12 lg:-left-16 top-1/2 -translate-y-1/2 p-3 md:p-4 rounded-full bg-brand-green/90 md:bg-brand-green text-brand-cream shadow-xl backdrop-blur-sm hover:bg-brand-green-dark transition-all duration-200 hover:scale-110 z-10"
                    aria-label="Previous Page"
                  >
                    <ChevronLeft size={isMobile ? 24 : 32} />
                  </button>

                  <button
                    onClick={nextPage}
                    className="absolute -right-2 md:-right-12 lg:-right-16 top-1/2 -translate-y-1/2 p-3 md:p-4 rounded-full bg-brand-green/90 md:bg-brand-green text-brand-cream shadow-xl backdrop-blur-sm hover:bg-brand-green-dark transition-all duration-200 hover:scale-110 z-10"
                    aria-label="Next Page"
                  >
                    <ChevronRight size={isMobile ? 24 : 32} />
                  </button>
                </div>

                {/* Page Counter & Download */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-12 pb-8">
                  <div className="flex items-center gap-2 font-futura text-brand-green font-medium">
                    {/* Mobile dots indicator or Text */}
                    <p className="uppercase tracking-widest text-sm">
                      {isMobile
                        ? `Page ${leftPageNum} of ${menuPages.length}`
                        : `Pages ${leftPageNum} - ${Math.min(rightPageNum, menuPages.length)} of ${menuPages.length}`}
                    </p>
                  </div>

                  <a
                    href="/menu/menu.pdf"
                    download
                    className="flex items-center justify-center gap-3 w-full md:w-auto font-futura font-bold text-sm uppercase tracking-widest border-2 border-brand-green text-brand-green px-8 py-4 rounded-lg hover:bg-brand-green hover:text-brand-cream transition-all duration-300"
                  >
                    <Download size={18} />
                    Download PDF
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* STICKY MOBILE TAGLINE BAR */}
      <div className="fixed bottom-0 left-0 w-full z-50 flex flex-col items-center justify-center bg-brand-green py-5 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] md:hidden">
        <p className="font-futura font-bold text-brand-cream text-xs uppercase tracking-[0.2em]">
          Coffee & Eatery
        </p>
      </div>
    </>
  );
}
