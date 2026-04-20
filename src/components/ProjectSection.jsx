import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { ExternalLink, Code } from "lucide-react";
import "./ProjectSection.css";

const projects = [
  {
    title: " Portfolio Website",
    desc: "A modern animated developer portfolio with AI-driven UI effects and smooth interactions.",
    tech: ["React", "Framer Motion", "CSS", "Vite"],
    image:"/public/portfolio.png",
    live: "#",
    code: "https://github.com/Rohit-RTS/Portfolio",
  },
  {
    title: "Club-Management-System",
    desc: "A web-based platform that connects students with college clubs, enabling easy discovery, management, and participation in club activities.",
    tech: ["MERN", "MySQL", "Node.js","Express.Js"],
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    live: "#",
    code: "https://github.com/Rohit-RTS/club-management-system",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">

        <AnimatedSection>
          <div className="projects-box">

            <h2 className="projects-title">
              My <span>Projects</span>
            </h2>

            <p className="projects-subtitle">
              Explore my featured work across web development and AI systems
            </p>

            {/* GRID */}
            <div className="project-grid">

              {projects.map((p, i) => (
                <AnimatedSection key={p.title} delay={i * 0.1}>
                  <motion.div whileHover={{ scale: 1.03 }} className="project-card">

                    <div className="project-image">
                      <img src={p.image} alt={p.title} />
                    </div>

                    <div className="project-content">
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>

                      <div className="tech">
                        {p.tech.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>

                      <div className="project-buttons">
                        <a href={p.live} className="btn live">
                          Live <ExternalLink size={14} />
                        </a>
                        <a href={p.code} className="btn code">
                          Code <Code size={14} />
                        </a>
                      </div>

                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}

            </div>

          </div>
        </AnimatedSection>

      </div>
    </section>
  );
};

export default ProjectsSection;