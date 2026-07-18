import PropTypes from "prop-types";
import { motion } from "framer-motion";

function SlideUp({
  children,
  delay = 0,
  y = 60
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0.2
      }}
      transition={{
        duration: 0.7,
        delay
      }}
    >
      {children}
    </motion.div>
  );
}

SlideUp.propTypes = {
  children: PropTypes.node,
  delay: PropTypes.number,
  y: PropTypes.number
};

export default SlideUp;