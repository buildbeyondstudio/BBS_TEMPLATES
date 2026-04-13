import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, MessageCircle } from "lucide-react";
import data from "../data/data.json";

export default function ContactSection() {
  const contactData = data.contact;
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppRedirect = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.mobile || !formData.message) {
      alert("Please fill in all fields before sending a message.");
      return;
    }

    const phone =
      contactData.items.find((item) => item.icon === "message-circle")?.phone ||
      "";
    const waMessage = `✨ *New Inquiry from Website* ✨\n\n*Name:* ${formData.name}\n*Mobile:* ${formData.mobile}\n*Message:* ${formData.message}`;
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(waMessage)}`;

    window.open(waUrl, "_blank");
  };

  return (
    <section
      id="contact"
      className="w-full bg-brand-cream py-16 md:py-20 relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 w-full relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Column - Info */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-futura font-medium text-brand-gold uppercase tracking-[0.12em] text-sm mb-3">
                {contactData.label}
              </p>
              <h2
                className="font-djingo text-brand-green text-5xl md:text-6xl mb-4 leading-[0.8]"
                style={{ letterSpacing: "-0.01em" }}
              >
                {contactData.heading.split("\n").map((line, idx) => (
                  <span key={idx}>
                    {line}
                    {idx < contactData.heading.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </h2>
              <p
                className="font-futura text-brand-green text-lg mb-8 max-w-sm"
                style={{ opacity: 0.8 }}
              >
                {contactData.subheading}
              </p>
            </motion.div>

            <div className="flex flex-col gap-5">
              {contactData.items.map((item, index) => {
                const iconMap = {
                  "map-pin": <MapPin size={24} strokeWidth={1.5} />,
                  phone: <Phone size={24} strokeWidth={1.5} />,
                  "message-circle": (
                    <MessageCircle size={24} strokeWidth={1.5} />
                  ),
                };

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="text-brand-gold mt-1">
                      {iconMap[item.icon]}
                    </div>
                    <div>
                      <p className="font-futura font-bold text-brand-green uppercase tracking-wider text-sm mb-1">
                        {item.title}
                      </p>
                      {item.isLink ? (
                        <a
                          href={
                            item.icon === "message-circle"
                              ? `https://wa.me/${item.phone}`
                              : `tel:${item.phone}`
                          }
                          className="font-futura text-brand-green hover:text-brand-gold transition-colors duration-200"
                          style={{ opacity: 0.8 }}
                        >
                          {item.text}
                        </a>
                      ) : (
                        <p
                          className={`font-futura leading-relaxed max-w-[280px] ${item.highlight ? "text-brand-gold font-bold" : "text-brand-green"}`}
                          style={!item.highlight ? { opacity: 0.8 } : {}}
                        >
                          {item.text}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="w-full lg:w-7/12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, type: "spring", bounce: 0.2 }}
              className="bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl"
              style={{ boxShadow: "0 25px 50px -12px rgba(27, 67, 50, 0.08)" }}
            >
              <form
                className="flex flex-col gap-6"
                onSubmit={handleWhatsAppRedirect}
              >
                <div className="flex flex-col gap-2">
                  <label className="font-futura font-bold text-brand-green text-xs uppercase tracking-widest">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={contactData.form.placeholders.name}
                    required
                    className="w-full bg-[#FAF3E0]/30 border border-brand-green/10 rounded-xl px-4 py-3.5 font-futura text-brand-green focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all duration-300 placeholder:text-brand-green/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-futura font-bold text-brand-green text-xs uppercase tracking-widest">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder={contactData.form.placeholders.mobile}
                    required
                    className="w-full bg-[#FAF3E0]/30 border border-brand-green/10 rounded-xl px-4 py-3.5 font-futura text-brand-green focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all duration-300 placeholder:text-brand-green/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-futura font-bold text-brand-green text-xs uppercase tracking-widest">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={contactData.form.placeholders.message}
                    required
                    className="w-full bg-[#FAF3E0]/30 border border-brand-green/10 rounded-xl px-4 py-3.5 font-futura text-brand-green focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all duration-300 resize-none placeholder:text-brand-green/30"
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="group w-full bg-brand-green text-brand-cream font-futura font-bold uppercase tracking-widest py-4 rounded-xl mt-4 flex items-center justify-center gap-2 hover:bg-[#112d21] transition-colors duration-300"
                >
                  {contactData.form.button}
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
