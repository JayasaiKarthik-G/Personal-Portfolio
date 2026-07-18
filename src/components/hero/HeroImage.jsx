import {
  Avatar,
  Box,
  Paper,
  Typography
} from "@mui/material";

import {
  FaJava,
  FaReact
} from "react-icons/fa";

import {
  SiRedux,
  SiSpringboot
} from "react-icons/si";

import { useTheme } from "@mui/material/styles";
import ProfileImg from "../../assets/images/profile.jpeg";

function HeroImage() {
  const theme = useTheme();
  return (
    <Box
      sx={{
        position: "relative",
        width: {
          xs: 280,
          sm: 380,
          md: 500
        },
        height: {
          xs: 280,
          sm: 380,
          md: 500
        },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        mx: "auto",
        mt: 5
      }}
    >
      {/* Outer Glow */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          bgcolor: theme.palette.primary.main,
          filter: "blur(60px)",
          opacity: theme.palette.mode === "light" ? 0.10 : 0.25,
          animation: "pulseGlow 4s ease-in-out infinite",

          "@keyframes pulseGlow": {
            "0%": {
              transform: "scale(1)"
            },
            "50%": {
              transform: "scale(1.08)"
            },
            "100%": {
              transform: "scale(1)"
            }
          }
        }}
      />

      {/* Rotating Border */}
      <Box
        sx={{
          position: "absolute",
          width: {
            xs: 250,
            sm: 340,
            md: 450
          },
          height: {
            xs: 250,
            sm: 340,
            md: 450
          },
          borderRadius: "50%",
          border: theme.palette.mode === "light"
          ? `3px solid ${theme.palette.primary.main}30`
          : `3px solid ${theme.palette.primary.main}55`,
          animation: "rotate 18s linear infinite",

          "@keyframes rotate": {
            from: {
              transform: "rotate(0deg)"
            },
            to: {
              transform: "rotate(360deg)"
            }
          }
        }}
      />

      {/* Avatar */}
      <Avatar
        src={ProfileImg}
        sx={{
          width: {
            xs: 200,
            sm: 290,
            md: 380
          },
          height: {
            xs: 200,
            sm: 290,
            md: 380
          },
          border: `8px solid ${theme.palette.primary.main}22`,
          boxShadow:
          theme.palette.mode === "light"
            ? `0 12px 30px ${theme.palette.primary.main}15`
            : `0 20px 60px ${theme.palette.primary.main}25`,
          zIndex: 2
        }}
      />

      {/* React */}
      <Paper
        elevation={8}
        sx={{
          position: "absolute",
          top: {
            xs: 10,
            sm: 15,
            md: 40
          },
          right: {
            xs: 10,
            sm: 35,
            md: 45
          },
          px: {xs: 1.5, sm: 2},
          py: {xs: 0.8, sm: 1},
          borderRadius: 3,
          display: "flex",
          alignItems: "center",
          gap: 1,
          bgcolor: "background.paper",
          zIndex: 3,

          animation:
            "floatReact 4s ease-in-out infinite",

          "@keyframes floatReact": {
            "0%,100%": {
              transform: "translateY(0)"
            },
            "50%": {
              transform: "translateY(-6px)"
            }
          }
        }}
      >
        <FaReact
          color="#61DAFB"
          size={20}
        />

        <Typography 
          fontWeight={600}
          sx={{fontSize: {xs: "0.9rem", sm: "1rem"}}}
        >
          React
        </Typography>
      </Paper>
      {/* Redux */}
      <Paper
        elevation={8}
        sx={{
          position: "absolute",
          bottom: {
            xs: 15,
            sm: 35,
            md: 60
          },
          left: {
            xs: 10,
            sm: 20,
            md: 40
          },
          px: {xs: 1.5, sm: 2},
          py: {xs: 0.8, sm: 1},
          borderRadius: 3,
          display: "flex",
          alignItems: "center",
          gap: 1,
          bgcolor: "background.paper",
          zIndex: 3,

          animation:
            "floatRedux 5s ease-in-out infinite",

          "@keyframes floatRedux": {
            "0%,100%": {
              transform: "translateY(0)"
            },
            "50%": {
              transform: "translateY(6px)"
            }
          }
        }}
      >
        <SiRedux
          color="#764ABC"
          size={18}
        />

        <Typography 
          fontWeight={600}
          sx={{fontSize: {xs: "0.9rem", sm: "1rem"}}}
        >
          Redux
        </Typography>
      </Paper>

      {/* Java */}
      <Paper
        elevation={8}
        sx={{
          position: "absolute",
          top: {
            xs: 60,
            sm: 120,
            md: 165
          },
          left: {
            xs: 10,
            sm: 10,
            md: 25
          },
          px: {xs: 1.5, sm: 2},
          py: {xs: 0.8, sm: 1},
          borderRadius: 3,
          display: "flex",
          alignItems: "center",
          gap: 1,
          bgcolor: "background.paper",
          zIndex: 3,

          animation:
            "floatJava 4.8s ease-in-out infinite",

          "@keyframes floatJava": {
            "0%,100%": {
              transform: "translate(0,0)"
            },
            "25%": {
              transform: "translate(-4px,-3px)"
            },
            "50%": {
              transform: "translate(0,-6px)"
            },
            "75%": {
              transform: "translate(4px,-3px)"
            }
          }
        }}
      >
        <FaJava
          color="#F89820"
          size={18}
        />

        <Typography 
          fontWeight={600}
          sx={{fontSize: {xs: "0.9rem", sm: "1rem"}}}  
        >
          Java
        </Typography>
      </Paper>

      {/* Spring Boot */}
      <Paper
        elevation={8}
        sx={{
          position: "absolute",
          right: {
            xs: 5,
            sm: 10,
            md: 20
          },
          bottom: {
            xs: 65,
            sm: 115,
            md: 150
          },
          px: {xs: 1.5, sm: 2},
          py: {xs: 0.8, sm: 1},
          borderRadius: 3,
          display: "flex",
          alignItems: "center",
          gap: 1,
          bgcolor: "background.paper",
          zIndex: 3,

          animation:
            "floatSpring 5.6s ease-in-out infinite",

          "@keyframes floatSpring": {
            "0%,100%": {
              transform: "translate(0,0)"
            },
            "25%": {
              transform: "translate(4px,3px)"
            },
            "50%": {
              transform: "translate(0,6px)"
            },
            "75%": {
              transform: "translate(-4px,3px)"
            }
          }
        }}
      >
        <SiSpringboot
          color="#6DB33F"
          size={18}
        />

        <Typography 
          fontWeight={600}
          sx={{fontSize: {xs: "0.9rem", sm: "1rem"}}}
        >
          Spring
        </Typography>
      </Paper>
    </Box>
  );
}

export default HeroImage;