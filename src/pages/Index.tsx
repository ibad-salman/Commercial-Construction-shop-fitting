import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroHelmet from "@/assets/hero-helmet.png";
import teamMember from "@/assets/team-member.png";
import designPlans from "@/assets/design-plans.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const Index = () => {
  return (
    <div>
      {/* Hero Section with Video */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://video.wixstatic.com/video/02cd8a_a0b650c6b0884aff8843a7c0bac73b1d/1080p/mp4/file.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-background/80" />

        <div className="relative z-10 container mx-auto px-4 lg:px-8 py-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
            className="max-w-3xl"
          >
            <motion.h1
              variants={fadeUp}
              className="font-heading text-5xl md:text-7xl lg:text-8xl uppercase leading-none tracking-tight"
            >
              Our business is to{" "}
              <span className="text-primary neon-text-strong">build</span> your business
            </motion.h1>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
              <span className="px-4 py-2 border border-primary text-primary font-heading uppercase text-sm tracking-wider neon-border">
                Commercial Construction
              </span>
              <span className="px-4 py-2 border border-primary text-primary font-heading uppercase text-sm tracking-wider neon-border">
                Shop Fitting
              </span>
              <span className="px-4 py-2 border border-primary text-primary font-heading uppercase text-sm tracking-wider neon-border">
                Property Development
              </span>
            </motion.div>

            <motion.p variants={fadeUp} className="mt-8 text-muted-foreground text-lg max-w-xl leading-relaxed">
              Albury-Wodonga's leading commercial construction team with in-house design — creators of innovative space solutions — delivering comprehensive concept to completion services.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex gap-4 flex-wrap">
              <Link
                to="/contact"
                className="px-8 py-3 bg-primary text-primary-foreground font-heading uppercase tracking-wider text-sm hover:shadow-[var(--neon-glow-strong)] transition-shadow"
              >
                Contact Us
              </Link>
              <Link
                to="/about"
                className="px-8 py-3 border border-foreground text-foreground font-heading uppercase tracking-wider text-sm hover:border-primary hover:text-primary transition-colors"
              >
                Read More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Design Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h2 className="font-heading text-4xl md:text-5xl uppercase text-primary neon-text">Design</h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>In-house design team = one point of contact.</p>
                <p>We capture your vision and create possibilities beyond imagination (but not beyond your budget).</p>
                <p>Your builder sits next to your designer — your designer is next to your project manager.</p>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <img src={designPlans} alt="Design plans" className="w-full rounded-sm border border-border" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advice Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="order-2 md:order-1"
            >
              <img src={teamMember} alt="Sustainabylt team" className="w-full rounded-sm border border-border" />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="order-1 md:order-2"
            >
              <h2 className="font-heading text-4xl md:text-5xl uppercase text-primary neon-text">Advice</h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>You know your business. We know construction.</p>
                <p>Let our team of experts guide you as you start your construction journey.</p>
                <p>From greenfield developments or tenancy procurement to open-day advertising and all the trades in between — whatever stage you're at, we have the expertise to help.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Construct Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h2 className="font-heading text-4xl md:text-5xl uppercase text-primary neon-text">Construct</h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>Nothing substitutes for quality.</p>
                <p>Turn to the team with more than 100 years experience in the construction industry.</p>
                <p>Drawing from local and national trades and suppliers, our team is available whether you are a sole-trader or a national brand, the little corner shop or the whole shopping mall.</p>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <img src={heroHelmet} alt="Construction" className="w-full rounded-sm border border-border" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl uppercase text-primary neon-text">Our Work</h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-4xl mx-auto border border-border neon-border"
          >
            <video controls className="w-full">
              <source src="https://video.wixstatic.com/video/02cd8a_a0b650c6b0884aff8843a7c0bac73b1d/1080p/mp4/file.mp4" type="video/mp4" />
            </video>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="font-heading text-4xl md:text-5xl uppercase">
              Let's start with <span className="text-primary neon-text-strong">hello!</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-xl mx-auto">
              Whether you have an idea on the back of a napkin or plans ready to go... give us a call today and find out how Sustainabylt can build your business.
            </p>
            <Link
              to="/contact"
              className="inline-block mt-8 px-10 py-4 bg-primary text-primary-foreground font-heading uppercase tracking-wider hover:shadow-[var(--neon-glow-strong)] transition-shadow"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
