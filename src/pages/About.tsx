import { motion } from "framer-motion";
import heroHelmet from "@/assets/hero-helmet.png";
import teamMember from "@/assets/team-member.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-heading text-5xl md:text-7xl uppercase text-primary neon-text-strong"
          >
            About Us
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.7, delay: 0.2 } } }}
            className="mt-6 text-muted-foreground text-xl max-w-2xl"
          >
            Albury-Wodonga's leading commercial construction team with in-house design.
          </motion.p>
        </div>
      </section>

      {/* Company story */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <h2 className="font-heading text-4xl uppercase text-primary neon-text">Our Company</h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>Based in Albury/Wodonga, a family-owned company since 2006. Construction is in our DNA — third generation builders & plumbers.</p>
                <p>Project management, commercial shopfitters, shop fit outs, commercial construction specialists, interior designer, property development.</p>
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <img src={teamMember} alt="Team" className="w-full rounded-sm border border-border" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-heading text-4xl uppercase text-primary neon-text text-center mb-16">
            What We Bring
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Design", desc: "In-house design team = one point of contact. We capture your vision and create possibilities beyond imagination." },
              { title: "Advice", desc: "You know your business, we know construction. Let our team of experts guide you through your construction journey." },
              { title: "Construct", desc: "Turn to the team with more than 100 years experience. From the little corner shop to the whole shopping mall." },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 bg-card border border-border hover:border-primary transition-colors group"
              >
                <h3 className="font-heading text-2xl uppercase text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="mt-4 text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <img src={heroHelmet} alt="Sustainabylt helmet" className="w-full max-w-4xl mx-auto rounded-sm border border-border" />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
