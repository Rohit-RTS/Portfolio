import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import "./SkillSection.css";

const categories = [
  {
    id: "fullstack",
    label: "Full-Stack",
    icon: "<>",
    title: "Full-Stack Developer",
    desc: "Building robust and scalable applications with modern technologies for both frontend and backend.",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "GraphQL", "REST APIs", "Redux", "TailwindCSS", "Jest"],
    expertise: [
      "Full-Stack Development",
      "UI/UX Design",
      "Front-End Devlopement",
      "Backend Devlopement",
      
    ],
  },
  {
    id: "uiux",
    label: "UI/UX",
    icon: "◎",
    title: "UI/UX Designer",
    desc: "Creating intuitive and engaging user interfaces with a focus on user experience and accessibility.",
    skills: ["Figma", "Adobe XD", "Sketch", "Prototyping", "Wireframing", "Design Systems", "User Research", "A/B Testing"],
    expertise: [
      "Full-Stack Development",
      "UI/UX Design",
      "Front-End Devlopement",
      "Backend Devlopement",
      
    ],
  },
  {
    id: "ai",
    label: "Backend",
    icon: "⚙",
    title: "Backend Devloper",
    desc: "Building scaleable backend systems",
    skills: ["Node.js","Express.js","MY SQL DB","MongoDB"],
     expertise: [
      "Full-Stack Development",
      "UI/UX Design",
      "Front-End Devlopement",
      "Backend Devlopement",
      
    ],
  },
  {
    id: "automation",
    label: "Front-End Devloper",
    icon: "⚡",
    title: "Front-End Devloper",
    desc: "Bringing Design to real life",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"],
      expertise: [
      "Full-Stack Development",
      "UI/UX Design",
      "Front-End Devlopement",
      "Backend Devlopement",
      
    ],
  },
  
  
];

const SkillsSection = () => {
  const [active, setActive] = useState(0);
  const cat = categories[active];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">

        {/* HEADER */}
        <AnimatedSection>
          <h2 className="skills-title">
            My <span>Expertise</span>
          </h2>

          <p className="skills-subtitle">
            With a diverse skill set across multiple disciplines, I bring a unique perspective to every project.
          </p>
        </AnimatedSection>

        {/* OVERVIEW */}
        <AnimatedSection delay={0.1}>
          <div className="skills-overview">

            <div className="skills-visual">
              <div className="shape shape1"></div>
              <div className="shape shape2"></div>
              <div className="shape shape3"></div>
            </div>

            <div className="skills-info">
              <h3>Multi-Disciplinary Expertise</h3>
              <p>
                My diverse skill set allows me to approach problems from multiple angles, creating comprehensive solutions.
              </p>

              <div className="expertise-grid">
                {cat.expertise.map((e) => (
                  <div key={e} className="expertise-item">
                    <div className="dot"></div>
                    <span>{e}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </AnimatedSection>

        {/* TABS */}
        <div className="tabs">
          {categories.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className={`tab ${active === i ? "active" : ""}`}
            >
              <span>{c.icon}</span> {c.label}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="skills-card"
          >
            <div className="skills-header">
              <span className="icon">{cat.icon}</span>
              <div>
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
              </div>
            </div>

            <div className="skills-list">
              {cat.skills.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default SkillsSection;