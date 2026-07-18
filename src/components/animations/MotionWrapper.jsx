import PropTypes from "prop-types";
import { motion } from "framer-motion";

function MotionWrapper({
  children
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2
      }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.15
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

MotionWrapper.propTypes = {
  children: PropTypes.node
};

export default MotionWrapper;