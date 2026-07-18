import {
  Box,
  Chip,
  Typography
} from "@mui/material";

import HeroButtons from "./HeroButtons";
import HeroSocials from "./HeroSocials";
import TypingText from "./TypingText";

import MotionWrapper from "../../components/animations/MotionWrapper";
import SlideUp from "../../components/animations/SlideUp";
import FadeIn from "../../components/animations/FadeIn";

function HeroContent() {
  return (
    <Box
      sx={{
        mt: 5
      }}
    >
      <MotionWrapper>

        <SlideUp delay={0}>
          <Chip
            label="👋 Welcome to my Portfolio"
            sx={(theme) => ({
              mt: 3,
              mb: 2,
              px: 1,
              py: 2.5,
              fontWeight: 700,
              borderRadius: 3,
              bgcolor: `${theme.palette.primary.main}20`,
              color: "primary.main",
              border: `1px solid ${theme.palette.primary.main}40`,
              backdropFilter: "blur(10px)",

              "& .MuiChip-label": {
                px: 1
              }
            })}
          />
        </SlideUp>

        <SlideUp delay={0.1}>
          <Typography
            variant="h6"
            fontWeight={600}
            color="primary.main"
          >
            Hello, I'm
          </Typography>
        </SlideUp>

        <SlideUp delay={0.2}>
          <Typography
            variant="h2"
            fontWeight={700}
            sx={{
              mt: 1,
              fontSize: {
                xs: "2rem",
                sm: "2.5rem",
                md: "3rem"
              },
              color: "text.primary"
            }}
          >
            Jayasai Karthik
          </Typography>
        </SlideUp>

        <FadeIn delay={0.3}>
          <TypingText />
        </FadeIn>

        <SlideUp delay={0.4}>
          <Typography
            color="text.secondary"
            lineHeight={1.9}
            maxWidth={550}
            sx={{ mt: 2 }}
          >
            Passionate Full Stack Developer specializing in
            React, Redux Toolkit, Spring Boot, Java and
            Material UI. I enjoy creating modern,
            responsive and user-friendly web applications.
          </Typography>
        </SlideUp>

        <SlideUp delay={0.5}>
          <Box>
            <HeroButtons />
          </Box>
        </SlideUp>

        <SlideUp delay={0.6}>
          <Box>
            <HeroSocials />
          </Box>
        </SlideUp>

      </MotionWrapper>
    </Box>
  );
}

export default HeroContent;