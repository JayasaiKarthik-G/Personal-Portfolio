import PropTypes from "prop-types";
import { motion } from "framer-motion";

import {
  Box,
  LinearProgress,
  Typography
} from "@mui/material";

function SkillProgress({
  name,
  value
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40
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
        duration: 0.6
      }}
    >
      <Box sx={{mb: 3}}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1
          }}
        >
          <Typography
            fontWeight={600}
            sx={{
              flex: 1,
              textAlign: "left"
            }}
          >
            {name}
          </Typography>

          <Typography
            fontWeight={700}
            color="text.secondary"
            sx={{
              minWidth: 48,
              textAlign: "right"
            }}
          >
            {value}%
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={value}
          sx={{
            height: 10,
            borderRadius: 5,

            bgcolor: "action.hover",

            "& .MuiLinearProgress-bar": {
              borderRadius: 5,
              bgcolor: "primary.main"
            }
          }}
        />
      </Box>
    </motion.div>
  );
}

SkillProgress.propTypes = {
  name: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired
};

export default SkillProgress;