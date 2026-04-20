import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Send, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons/SocialIcons";
import "./ContactSection.css"

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">

        <AnimatedSection>
          <h2 className="contact-title">
            Get <span>In Touch</span>
          </h2>
          <p className="contact-subtitle">
            Have a project in mind or want to discuss opportunities?
          </p>
        </AnimatedSection>

        <div className="contact-grid">

          {/* LEFT */}
          <AnimatedSection>
            <div className="contact-card">

              <div className="contact-item">
                <Mail className="icon" />
                <div>
                  <p>Email</p>
                  <span>rohitgarud46@gmail.com</span>
                </div>
              </div>

              <div className="contact-item">
                <Phone className="icon" />
                <div>
                  <p>Phone</p>
                  <span>Available upon request</span>
                </div>
              </div>

              <div className="contact-item">
                <MapPin className="icon" />
                <div>
                  <p>Location</p>
                  <span>Pune,PCMC</span>
                </div>
              </div>

              <div className="social-links">
                <a href="https://www.linkedin.com/in/rohit-garud-6b7458325/"><LinkedinIcon /> LinkedIn</a>
                <a href="https://github.com/Rohit-RTS"><GithubIcon /> GitHub</a>
                <a href="#">Behance</a>
              </div>

            </div>
          </AnimatedSection>

          {/* RIGHT FORM */}
          <AnimatedSection>
            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="row">
                <input
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <input
                placeholder="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />

              <textarea
                rows="5"
                placeholder="Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              <motion.button
                whileHover={{ scale: 1.02 }}
                type="submit"
                className="send-btn"
              >
                Send Message <Send size={16} />
              </motion.button>

            </form>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;