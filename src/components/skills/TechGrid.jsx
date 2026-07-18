import {
  Avatar,
  Box,
  Grid,
  Paper,
  Typography
} from "@mui/material";

import JavascriptIcon from "@mui/icons-material/Javascript";
import HtmlIcon from "@mui/icons-material/Html";
import CssIcon from "@mui/icons-material/Css";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";
import IntegrationInstructionsRoundedIcon from "@mui/icons-material/IntegrationInstructionsRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import DnsRoundedIcon from "@mui/icons-material/DnsRounded";
import ApiRoundedIcon from "@mui/icons-material/ApiRounded";

const technologies = [
  {
    name: "React",
    icon: <CodeRoundedIcon />,
    color: "#61DAFB"
  },
  {
    name: "Redux Toolkit",
    icon: <HubRoundedIcon />,
    color: "#764ABC"
  },
  {
    name: "Material UI",
    icon: <DataObjectRoundedIcon />,
    color: "#007FFF"
  },
  {
    name: "JavaScript",
    icon: <JavascriptIcon />,
    color: "#F7DF1E"
  },
  {
    name: "HTML",
    icon: <HtmlIcon />,
    color: "#E34F26"
  },
  {
    name: "CSS",
    icon: <CssIcon />,
    color: "#1572B6"
  },
  {
    name: "Java",
    icon: <IntegrationInstructionsRoundedIcon />,
    color: "#F89820"
  },
  {
    name: "Spring Boot",
    icon: <StorageRoundedIcon />,
    color: "#6DB33F"
  },
  {
    name: "Hibernate",
    icon: <DnsRoundedIcon />,
    color: "#59666C"
  },
  {
    name: "RESTful API",
    icon: <ApiRoundedIcon />,
    color: "#00ACC1"
  },
  {
    name: "MySQL",
    icon: <StorageRoundedIcon />,
    color: "#4479A1"
  },
  {
    name: "JWT",
    icon: <SecurityRoundedIcon />,
    color: "#FF9800"
  }
];

function TechGrid() {
  return (
    <Box sx={{mt: 8}}>
      <Typography
        variant="h5"
        fontWeight={700}
        align="center"
        sx={{mb: 4}}
      >
        Tech Stack
      </Typography>

      <Grid
        container
        spacing={4}
      >
        {technologies.map((tech) => (
          <Grid
            key={tech.name}
            size={{
              xs: 6,
              sm: 3,
              md: 2,
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 3,
                textAlign: "center",
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                transition: ".35s",

                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow:
                    "0 20px 40px rgba(0,0,0,.12)"
                },
                "&:hover .MuiAvatar-root": {
                  bgcolor: tech.color,
                  color: "#fff",
                  transform: "rotate(10deg) scale(1.08)"
                }
              }}
            >
              <Avatar
                className="tech-avatar"
                sx={{
                  width: 64,
                  height: 64,
                  mx: "auto",
                  mb: 2,
                  bgcolor: `${tech.color}20`,
                  color: tech.color,
                  transition: "all .35s ease"
                }}
              >
                {tech.icon}
              </Avatar>

              <Typography
                fontWeight={700}
              >
                {tech.name}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default TechGrid;