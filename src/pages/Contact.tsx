import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Mail } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We'll be in touch soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div>
      <section className="relative py-32 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="font-heading text-5xl md:text-7xl uppercase text-primary neon-text-strong">
            Contact
          </motion.h1>
          <motion.p
            initial="hidden" animate="visible"
            variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.7, delay: 0.2 } } }}
            className="mt-6 text-muted-foreground text-xl max-w-2xl"
          >
            Let's start with hello! Give us a call today and find out how Sustainabylt can build your business.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <h2 className="font-heading text-3xl uppercase text-primary neon-text mb-8">Get In Touch</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { label: "Name", key: "name" as const, type: "text" },
                  { label: "Email", key: "email" as const, type: "email" },
                  { label: "Phone", key: "phone" as const, type: "tel" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-heading uppercase tracking-wider text-muted-foreground mb-2">{field.label}</label>
                    <input
                      type={field.type}
                      value={formData[field.key]}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      required={field.key !== "phone"}
                      className="w-full bg-secondary border border-border px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-heading uppercase tracking-wider text-muted-foreground mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full bg-secondary border border-border px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-10 py-3 bg-primary text-primary-foreground font-heading uppercase tracking-wider hover:shadow-[var(--neon-glow-strong)] transition-shadow"
                >
                  Submit
                </button>
              </form>
            </motion.div>

            {/* Info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-10">
              <div>
                <h2 className="font-heading text-3xl uppercase text-primary neon-text mb-8">Contact Info</h2>
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <Phone className="text-primary mt-1 shrink-0" size={20} />
                    <div>
                      <p className="text-foreground">Alex: 0438 122 185</p>
                      <p className="text-foreground">David: 0417 474 040</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <MapPin className="text-primary mt-1 shrink-0" size={20} />
                    <div>
                      <p className="text-foreground font-medium">Head Office & Workshop</p>
                      <p className="text-muted-foreground">1/330 Kiewa St, Albury, NSW 2640</p>
                      <p className="text-muted-foreground text-sm mt-1">By Appointment Only</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <Mail className="text-primary mt-1 shrink-0" size={20} />
                    <p className="text-muted-foreground">PO Box 103, Albury NSW 2640</p>
                  </div>
                </div>
              </div>

              {/* Video */}
              <div className="border border-border neon-border">
                <video controls className="w-full">
                  <source src="https://video.wixstatic.com/video/02cd8a_a0b650c6b0884aff8843a7c0bac73b1d/1080p/mp4/file.mp4" type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
