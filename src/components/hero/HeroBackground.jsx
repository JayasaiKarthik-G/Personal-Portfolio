import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";

function HeroBackground() {
  const theme = useTheme();
  return (
    <>
      {/* Cyan Glow */}
      <Box
        sx={{
          position: "absolute",
          top: {
            xs: "-12%",
            md: "-15%"
          },
          left: {
            xs: "-15%",
            md: "-12%"
          },
          width: "clamp(220px,32vw,420px)",
          height: "clamp(220px,32vw,420px)",
          borderRadius: "50%",
          background: `radial-gradient(
            circle,
            ${theme.palette.primary.main} 0%,
            transparent 70%
          )`,
          opacity: theme.palette.mode === "light" ? 0.08 : 0.18,
          filter: "blur(clamp(45px,6vw,70px))",
          animation: "floatGlow1 8s ease-in-out infinite",

          "@keyframes floatGlow1": {
            "0%,100%": {
              transform: "translate(0,0)"
            },
            "50%": {
              transform: "translate(30px,25px)"
            }
          }
        }}
      />

      {/* Purple Glow */}
      <Box
        sx={{
          position: "absolute",
          right: {
            xs: "-28%",
            md: "-24%"
          },
          bottom: {
            xs: "-18%",
            md: "-15%"
          },
          width: "clamp(220px,32vw,420px)",
          height: "clamp(220px,32vw,420px)",
          borderRadius: "50%",
          background: `radial-gradient(
            circle,
            ${theme.palette.primary.main} 0%,
            transparent 70%
          )`,
          opacity: theme.palette.mode === "light" ? 0.05 : 0.12,
          filter: "blur(clamp(55px,7vw,90px))",
          animation: "floatGlow2 10s ease-in-out infinite",

          "@keyframes floatGlow2": {
            "0%,100%": {
              transform: "translate(0,0)"
            },
            "50%": {
              transform: "translate(-40px,-35px)"
            }
          }
        }}
      />

      {/* Top Ring */}
      <Box
        sx={{
          position: "absolute",
          top: {
            xs: "12%",
            md: "18%"
          },
          right: {
            xs: "4%",
            md: "12%"
          },
          width: "clamp(120px,18vw,220px)",
          height: "clamp(120px,18vw,220px)",
          borderRadius: "50%",
          border: theme.palette.mode === "light"
          ? `1px solid ${theme.palette.primary.main}15`
          : `1px solid ${theme.palette.primary.main}30`,
        }}
      />

      {/* Bottom Ring */}
      <Box
        sx={{
          position: "absolute",
          bottom: {
            xs: "8%",
            md: "12%"
          },
          left: {
            xs: "4%",
            md: "8%"
          },
          width: "clamp(90px,12vw,150px)",
          height: "clamp(90px,12vw,150px)",
          borderRadius: "50%",
          border: `1px solid ${theme.palette.divider}`
        }}
      />
    </>
  );
}

export default HeroBackground;