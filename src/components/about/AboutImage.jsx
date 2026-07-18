import {
  Avatar,
  Box,
  Paper,
  Stack,
  Typography
} from "@mui/material";

import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import AboutImg from "../../assets/images/about.jpeg";
import { useTheme } from "@mui/material/styles";

function AboutImage() {
  const theme = useTheme();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2
      }}
    >
      {/* Profile Image */}
      <Box
        sx={{
          position: "relative",
          width: {
            xs: 240,
            sm: 320,
            md: 380
          },
          height: {
            xs: 240,
            sm: 320,
            md: 380
          },
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        {/* Background Glow */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            bgcolor: theme.palette.primary.main,
            filter: "blur(70px)",
            opacity: .18
          }}
        />

        {/* Outer Gradient Ring */}
        <Box
          sx={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            p: 1,
            bgcolor: theme.palette.primary.main,
            boxShadow: `0 20px 60px ${theme.palette.primary.main}50`,
            transition: ".35s",

            "&:hover": {
              transform: "scale(1.02)"
            }
          }}
        >
          {/* Inner Ring */}
          <Box
            sx={{
              width: "100%",
              height: "100%",
              p: 1,
              borderRadius: "50%",
              bgcolor: "background.default"
            }}
          >
            <Avatar
              src={AboutImg}
              alt="Profile"
              sx={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* Role Card */}
      <Paper
        elevation={0}
        sx={{
          mt: 3,
          p: 1,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          color: "text.primary",
          backdropFilter: "blur(12px)",
          textAlign: "center",
          width: "100%",
          maxWidth: 240
        }}
      >
        <Typography
          variant="h6"
          fontWeight={600}
          sx={{fontSize: {
            xs: "1rem",
            sm: "1.1rem",
            md: "1.2rem"
          }}}
        >
          Full Stack Developer
        </Typography>

        <Typography
          color="text.secondary"
          mt={0.5}
        >
          React • Spring Boot • Java
        </Typography>
      </Paper>

    </Box>
  );
}

export default AboutImage;