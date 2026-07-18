import {
  Avatar,
  Box,
  Chip,
  Paper,
  Stack,
  Typography
} from "@mui/material";

import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";

function ExperienceCard() {
  return (
    <Paper
      elevation={0}
      sx={{
        mt: 4,
        p: 4,
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        overflow: "hidden",
        position: "relative",

        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: 6,
          height: "100%",
          background:
            "linear-gradient(180deg,#00E5FF,#7C4DFF)"
        }
      }}
    >
      <Stack
        direction={{
          xs: "column",
          sm: "row"
        }}
        spacing={3}
        alignItems={{
          xs: "flex-start",
          sm: "center"
        }}
      >
        <Avatar
          sx={{
            width: 72,
            height: 72,
            bgcolor: "primary.main"
          }}
        >
          <WorkRoundedIcon fontSize="large" />
        </Avatar>

        <Box flex={1}>
          <Typography
            variant="h5"
            fontWeight={700}
          >
            Full Stack Developer
          </Typography>

          <Typography
            color="primary.main"
            fontWeight={600}
            mt={0.5}
          >
            React • Redux Toolkit • Spring Boot
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            mt={2}
          >
            <CalendarMonthRoundedIcon
              fontSize="small"
              color="action"
            />

            <Typography
              variant="body2"
              color="text.secondary"
            >
              2024 - Present
            </Typography>
          </Stack>
        </Box>
      </Stack>

      <Typography
        mt={4}
        color="text.secondary"
        lineHeight={1.9}
      >
        Developing scalable full stack applications using
        React, Redux Toolkit, Material UI, Java, Spring Boot
        and REST APIs. Passionate about writing clean,
        maintainable code while creating responsive user
        interfaces and high-performance backend services.
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          mt: 4,

          "& .MuiChip-root": {
            maxWidth: "100%",
            minWidth: 0
          },

          "& .MuiChip-label": {
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap"
          }
        }}
      >
        <Chip
          icon={<CodeRoundedIcon />}
          label="React"
          color="primary"
        />

        <Chip
          label="Redux Toolkit"
          color="secondary"
        />

        <Chip
          label="Material UI"
          color="success"
        />

        <Chip
          label="Java"
          color="warning"
        />

        <Chip
          label="Spring Boot"
          color="info"
        />

        <Chip
          label="REST API"
          color="error"
        />
      </Box>

      <Box
        mt={4}
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          mt: 4,

          "& .MuiChip-root": {
            width: {
              xs: "100%",
              sm: "auto"
            },
            justifyContent: "center"
          }
        }}
      >
        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            borderRadius: 3
          }}
        >
          <Typography
            fontWeight={600}
            gutterBottom
          >
            Frontend
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            React, Redux Toolkit, Material UI, JavaScript,
            Responsive Design, API Integration.
          </Typography>
        </Paper>

        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            borderRadius: 3
          }}
        >
          <Typography
            fontWeight={600}
            gutterBottom
          >
            Backend
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Java, Spring Boot, REST APIs, MySQL, JWT,
            Authentication and CRUD Applications.
          </Typography>
        </Paper>
      </Box>
    </Paper>
  );
}

export default ExperienceCard;