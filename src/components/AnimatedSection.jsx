import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const AnimatedSection = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={
          isInView
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 30, scale: 0.98 }
        }
        transition={{
          duration: 0.6,
          ease: "easeOut",
          delay,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default AnimatedSection;