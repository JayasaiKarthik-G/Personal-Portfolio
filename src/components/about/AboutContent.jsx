import {
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Stack,
  Typography
} from "@mui/material";

import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";

import resumePdf from "../../assets/resume/Resume.pdf";

import MotionWrapper from "../../components/animations/MotionWrapper";
import SlideUp from "../../components/animations/SlideUp";

const personalInfo = [
  {
    title: "Name",
    value: "Jayasai Karthik"
  },
  {
    title: "Date of Birth",
    value: "Nov 11, 2003"
  },
  {
    title: "Qualification",
    value: "B.Tech"
  },
  {
    title: "Location",
    value: "Hyderabad, India"
  }
];

const handleContact = () => {
  document.getElementById("contact")?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
};

function AboutContent() {
  return (
    <Box>
      <MotionWrapper>

        <SlideUp delay={0}>
          <Chip
            label="Who Am I?"
            color="primary"
            sx={{
              mb: 3,
              fontWeight: 600
            }}
          />
        </SlideUp>

        <SlideUp delay={0.1}>
          <Typography
            variant="h6"
            fontWeight={700}
            gutterBottom
          >
            Passionate Full Stack Developer
          </Typography>
        </SlideUp>

        <SlideUp delay={0.2}>
          <Typography
            color="text.secondary"
            sx={{
              lineHeight: 1.9,
              mb: 3
            }}
          >
            I am a passionate Full Stack Developer with strong
            knowledge in React, Redux Toolkit, Material UI,
            Java, Spring Boot and REST APIs. I enjoy building
            responsive, scalable and modern web applications
            with clean architecture and reusable components.
          </Typography>
        </SlideUp>

        <SlideUp delay={0.3}>
          <Grid
            container
            spacing={2}
            sx={{ mb: 5 }}
          >
            {personalInfo.map((item) => (
              <Grid
                key={item.title}
                size={{
                  xs: 12,
                  sm: 6
                }}
              >
                <Box
                  sx={{
                    py: 1,
                    borderBottom: "1px solid",
                    borderColor: "divider"
                  }}
                >
                  <Typography
                    sx={{
                      color: "primary.main",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      textTransform: "uppercase",
                      letterSpacing: 0.8
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 500,
                      fontSize: "1rem",
                      wordBreak: "break-word"
                    }}
                  >
                    {item.value}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </SlideUp>

        <SlideUp delay={0.4}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
          >
            <Button
              component="a"
              href={resumePdf}
              download="Jayasai_Karthik_Resume.pdf"
              variant="contained"
              size="large"
              startIcon={<DownloadRoundedIcon />}
              sx={{
                px: 3,
                py: 1,
                borderRadius: 3
              }}
            >
              Download Resume
            </Button>

            <Button
              variant="outlined"
              size="large"
              startIcon={<EmailRoundedIcon />}
              onClick={handleContact}
              sx={{
                px: 3,
                py: 1,
                borderRadius: 3
              }}
            >
              Contact Me
            </Button>
          </Stack>
        </SlideUp>

      </MotionWrapper>
    </Box>
  );
}

export default AboutContent;