import { Instagram, Youtube, Twitter } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import data from "../data/data.json";

export default function Footer() {
  const footerData = data.footer;

  const socialLinks = [
    {
      icon: <Instagram size={20} />,
      href: footerData.socials.instagram,
      label: "Instagram",
    },
  ];

  return (
    <footer className="w-full bg-[#15402D] pt-16 pb-6">
      <div className="max-w-[1280px] mx-auto px-6 w-full">
        {/* FOUR COLUMNS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1 — Logo + Tagline + Socials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-start gap-4"
          >
            {/* Logo */}
            <Link
              to="/"
              className="font-djingo text-brand-cream text-3xl tracking-widest"
            >
              <img src="/logo.png" className="h-11 object-cover" alt="DOZZED" />
            </Link>

            {/* Tagline */}
            <p
              className="font-futura text-brand-cream text-sm leading-relaxed"
              style={{ opacity: 0.7, fontWeight: 300 }}
            >
              {data.brand.description}.
              <br />
              {footerData.tagline}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-brand-cream hover:text-brand-gold transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2 — Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <p className="font-futura font-medium text-brand-gold uppercase tracking-[0.12em] text-sm">
              Quick Links
            </p>
            <ul className="flex flex-col gap-3">
              {footerData.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-futura text-brand-cream text-sm hover:text-brand-gold transition-colors duration-200"
                    style={{ fontWeight: 300 }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 — Contact & Address */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col gap-4"
          >
            <p className="font-futura font-medium text-brand-gold uppercase tracking-[0.12em] text-sm">
              {footerData.contact.label}
            </p>
            <div className="flex flex-col gap-3">
              {/* Address */}
              <p className="font-futura text-brand-gold font-bold text-sm leading-relaxed max-w-[200px]">
                {footerData.contact.location}
              </p>

              {/* Phone */}
              <a
                href={`tel:${footerData.contact.phoneRaw}`}
                className="font-futura text-brand-cream text-sm hover:text-brand-gold transition-colors duration-200"
                style={{ fontWeight: 300 }}
              >
                {footerData.contact.phone}
              </a>
            </div>
          </motion.div>

          {/* Column 4 — Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col gap-4"
          >
            <p className="font-futura font-medium text-brand-gold uppercase tracking-[0.12em] text-sm">
              {footerData.hours.label}
            </p>
            <div className="flex flex-col gap-3">
              {footerData.hours.items?.map((timing, idx) => (
                <div key={idx}>
                  <p className="font-futura font-bold text-brand-cream text-sm">
                    {timing.days}
                  </p>
                  <div className="flex flex-col gap-0.5 mt-1">
                    <p
                      className="font-futura text-brand-cream text-sm"
                      style={{ opacity: 0.7, fontWeight: 300 }}
                    >
                      {timing.hours}
                    </p>
                    {timing.note && (
                      <p className="font-futura text-brand-gold text-xs uppercase tracking-widest mt-0.5">
                        {timing.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* DIVIDER */}
        <div
          className="w-full h-px bg-brand-cream mb-6"
          style={{ opacity: 0.1 }}
        />

        {/* BOTTOM BAR */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <p
            className="font-futura text-brand-cream text-xs tracking-widest"
            style={{ opacity: 0.5, fontWeight: 300 }}
          >
            © {new Date().getFullYear()} {data.brand.name} Coffee & Eatery. All
            rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
