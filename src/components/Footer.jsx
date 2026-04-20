import { GithubIcon, LinkedinIcon } from "./icons/SocialIcons";
import "./Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="grid">

          {/* BRAND */}
          <div>
            <h3 className="gradient-text">GVK Portfolio</h3>
            <p>
              A multidisciplinary professional specializing in Full-Stack Development,
              UI/UX design, AI Engineering, Automation, DevOps, and Entrepreneurship.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4>Quick Links</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {["Home", "About", "Skills", "Projects", "Contact"].map((link) => (
                <a
                  key={link}
                  href={link === "Home" ? "#" : `#${link.toLowerCase()}`}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h4>Services</h4>
            <div>
              {[
                "Full-Stack Development",
                "UI/UX Design",
                "AI Solutions",
                "Automation",
                "DevOps Engineering",
                "Consulting",
              ].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>

          {/* CONNECT */}
          <div>
            <h4>Connect</h4>

            <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
              <a href="#" className="social-icon-glow">
                <GithubIcon className="w-5 h-5" />
              </a>
              <a href="#" className="social-icon-glow">
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </div>

            <div>
              <p>Email:</p>
              <p style={{ color: "white" }}>venkatakousik@gmail.com</p>

              <p style={{ marginTop: "10px" }}>Location:</p>
              <p style={{ color: "white" }}>Hyderabad, Telangana, India</p>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="gradient-text">GVK Portfolio</span>. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;