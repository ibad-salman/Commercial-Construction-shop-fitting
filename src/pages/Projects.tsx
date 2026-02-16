import { motion } from "framer-motion";
import project1 from "@/assets/project-1.png";
import project2 from "@/assets/project-2.png";
import project3 from "@/assets/project-3.png";
import project4 from "@/assets/project-4.png";
import project5 from "@/assets/project-5.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const projects = [
  { img: project1, title: "Commercial Fit-Out", desc: "Modern café and dining space with timber finishes" },
  { img: project2, title: "Bar & Hospitality", desc: "Custom green tile bar with brass accents" },
  { img: project3, title: "Structural Works", desc: "Large-scale roof lift and structural install" },
  { img: project4, title: "Retail Interior", desc: "Luxury spa and therapy fit-out with living walls" },
  { img: project5, title: "Wellness Centre", desc: "Harmony Natural Therapy complete build" },
];

const Projects = () => {
  return (
    <div>
      <section className="relative py-32 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="font-heading text-5xl md:text-7xl uppercase text-primary neon-text-strong">
            Projects
          </motion.h1>
          <motion.p
            initial="hidden" animate="visible"
            variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.7, delay: 0.2 } } }}
            className="mt-6 text-muted-foreground text-xl max-w-2xl"
          >
            A selection of our commercial construction and fit-out work across Albury-Wodonga and beyond.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.7, delay: i * 0.1 } } }}
                className="group relative overflow-hidden border border-border hover:border-primary transition-colors"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 bg-card">
                  <h3 className="font-heading text-xl uppercase text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="mt-2 text-muted-foreground text-sm">{project.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-4xl mx-auto">
            <h2 className="font-heading text-4xl uppercase text-primary neon-text text-center mb-12">In Action</h2>
            <div className="border border-border neon-border">
              <video controls className="w-full">
                <source src="https://video.wixstatic.com/video/02cd8a_a0b650c6b0884aff8843a7c0bac73b1d/1080p/mp4/file.mp4" type="video/mp4" />
              </video>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
