import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import "./EducationSection.css";

const EducationSection = () => {
  return (
    <section id="education" className="education">
      <div className="education-container">

        <AnimatedSection>
          <div className="education-box">

            {/* TITLE */}
            <h2 className="edu-title">
              Education & <span>Profile</span>
            </h2>

            <div className="edu-grid">

              {/* LEFT SIDE */}
              <div className="edu-card">

                <h3>👤 Personal Info</h3>
                <p>Rohit Garud</p>
                <p>📞 +91 9822682959</p>
                <p>📧 rohitgarud46@gmail.com</p>
                <p>📍 Pune, India</p>

                <p>
                  🔗 GitHub: <a href="https://github.com/repos">repos</a>
                </p>

              </div>

              {/* RIGHT SIDE */}
              <div className="edu-card">

                <h3>🎓 Education</h3>
                <p><b>B.Tech IT Engineering</b></p>
                <p>JSPM RSCOE, Pune</p>
                <p>2024 – 2028</p>
                <p>CGPA: 9.0 / 10</p>

              </div>

              {/* SKILLS */}
              <div className="edu-card">

                <h3>⚡ Skills</h3>
                <p>
                  React • Node.js • Express • MongoDB <br />
                  C++ • JavaScript • MySQL
                </p>

              </div>

              {/* PROJECTS MINI */}
              <div className="edu-card">

                <h3>🚀 Projects</h3>

                <p><b>Club Portal</b> (Full Stack)</p>
                <p>React + Node + MySQL</p>

                <p><b>Docs System</b></p>
                <p>Markdown → Web Converter</p>

              </div>

            </div>

          </div>
        </AnimatedSection>

      </div>
    </section>
  );
};

export default EducationSection;