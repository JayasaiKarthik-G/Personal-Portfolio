import PropTypes from "prop-types";

import {
  Box,
  Paper,
  Typography
} from "@mui/material";

import SkillProgress from "./SkillProgress";

function SkillCard({
  skill
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        height: "100%",
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        transition: ".35s",

        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: (theme) =>
            `0 20px 45px ${theme.palette.primary.main}25`
        }
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 3
        }}
      >
        <Box
          sx={{
            width: 10,
            height: {xs: 80, sm: 50},
            borderRadius: 10,
            bgcolor: "primary.main",
            mr: 2
          }}
        />

        <Box>
          <Typography
            variant="h5"
            fontWeight={700}
          >
            {skill.title}
          </Typography>

          <Typography
            color="text.secondary"
            mt={0.5}
          >
            {skill.description}
          </Typography>
        </Box>
      </Box>

      {skill.items.map((item) => (
        <SkillProgress
          key={item.name}
          name={item.name}
          value={item.value}
        />
      ))}
    </Paper>
  );
}

SkillCard.propTypes = {
  skill: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    items: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        value: PropTypes.number.isRequired
      })
    ).isRequired
  }).isRequired
};

export default SkillCard;