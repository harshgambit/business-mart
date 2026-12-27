import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export const viewportOnce = { once: true, margin: "-8% 0px -8% 0px" };

/**
 * Scroll-triggered fade/rise wrapper.
 * Reduced-motion users are handled globally via MotionConfig
 * reducedMotion="user" in App.jsx (transforms are disabled there).
 */
export default function Reveal({ children, className, delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
