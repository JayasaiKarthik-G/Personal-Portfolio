import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";

function SectionTitle({
  subtitle,
  title,
  description,
  align = "center"
}) {
  return (
    <Box
      sx={{
        textAlign: align,
        mb: {
          xs: 4,
          sm: 6,
          md: 8
        },
        maxWidth: 750,
        mx: align === "center" ? "auto" : 0
      }}
    >
      {subtitle && (
        <Typography
          variant="overline"
          sx={{
            color: "primary.main",
            fontWeight: 700,
            letterSpacing: 2,
            display: "block",
            mb: 1
          }}
        >
          {subtitle}
        </Typography>
      )}

      <Typography
        variant="h2"
        sx={{
          fontWeight: 700,
          mb: 2,
          fontSize: {
            xs: "2rem",
            sm: "2.5rem",
            md: "3rem"
          }
        }}
      >
        {title}
      </Typography>

      {description && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            lineHeight: 1.9,
            fontSize: {
              xs: "0.9rem",
              md: "1rem"
            }
          }}
        >
          {description}
        </Typography>
      )}
    </Box>
  );
}

SectionTitle.propTypes = {
  subtitle: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  align: PropTypes.oneOf([
    "left",
    "center",
    "right"
  ])
};

export default SectionTitle;