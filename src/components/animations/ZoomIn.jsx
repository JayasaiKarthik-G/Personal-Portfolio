import PropTypes from "prop-types";
import { motion } from "framer-motion";

function ZoomIn({
  children,
  delay = 0
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.8
      }}
      whileInView={{
        opacity: 1,
        scale: 1
      }}
      viewport={{
        once: true,
        amount: 0.2
      }}
      transition={{
        duration: 0.6,
        delay
      }}
    >
      {children}
    </motion.div>
  );
}

ZoomIn.propTypes = {
  children: PropTypes.node,
  delay: PropTypes.number
};

export default ZoomIn;