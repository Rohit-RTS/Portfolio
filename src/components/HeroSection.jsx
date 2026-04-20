import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import profileImg from "./mylinkein.png";
import "./HeroSection.css";

const roles = [
  "Front-End Developer",
  "Backend Developer",
  "Full-Stack Developer",
  "Entrepreneur",
];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => {
        setText((prev) => current.slice(0, prev.length + 1));
      }, 80);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => {
        setText((prev) => prev.slice(0, -1));
      }, 40);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-grid">

          {/* LEFT */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="badge"
            >
              Available for Internships
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Hello, I'm
            </motion.h1>

            <motion.h1 className="gradient-text">
              Rohit Namdev Garud
            </motion.h1>

            <p className="typing">
              I'm a <span>{text}</span>
            </p>

            <p className="desc">
              Developing intelligent solutions with machine learning
            </p>

            <div className="buttons">
              <button className="primary">
                Get In Touch <ArrowRight size={16} />
              </button>

              <button className="secondary">
                <a href="/RohitUpdatedresume.pdf" download className="resume-btn">
  <Download size={14} /> Resume
</a>
              </button>
            </div>
          </div>

          {/* RIGHT (IMAGE FIXED) */}
          <div className="hero-right">
            <div className="profile">
              <img
      src={profileImg}
      alt="profile"
      className="profile-img"
    />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;