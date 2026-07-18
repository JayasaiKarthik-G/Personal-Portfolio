import { Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

function Logo() {
  const theme = useTheme();
  return (
    <Typography
      component="a"
      href="#home"
      sx={{
        textDecoration: "none",
        fontSize: {
          xs: "1.2rem",
          sm: "1.5rem",
          md: "1.8rem"
        },
        fontWeight: 800,
        letterSpacing: 1,
        background: `linear-gradient(
          90deg,
          ${theme.palette.primary.main},
          ${theme.palette.primary.light}
        )`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        cursor: "pointer",
        userSelect: "none"
      }}
    >
      Jayasai Karthik
    </Typography>
  );
}

export default Logo;