import { motion } from "framer-motion";
import "./About.css"
import AnimatedSection from "./AnimatedSection";
import { Code2, Palette, Brain, Zap } from "lucide-react";
import "./About.css";

const services = [
  
 
  { title: "Front-End Devlopement", desc: "End-to-end design solutions with modern technologies", icon: Code2 },
   { title: "UI/UX Design", desc: "Creating cool design for web-pages", icon: Palette },
  { title: "Full-Stack Devlopement", desc: "Connecting Front-End and Backend for efficient web performance", icon: Brain },
   { title: "Backend Devlopement", desc: "Building scaleable backend systems", icon: Brain },
 
];

const AboutSection = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">

        {/* HEADER */}
        <AnimatedSection>
          <h2 className="about-title">
            About <span>Me</span>
          </h2>

          <p className="about-subtitle">
            I create immersive digital experiences that combine cutting-edge technology with intuitive design.
          </p>
        </AnimatedSection>

        {/* GRID */}
        <div className="about-grid">
          {services.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="service-card"
              >
                <div className="icon-box">
                  <s.icon />
                </div>

                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutSection;