import { Box, Button, Grid } from "@mui/material";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";

import MotionWrapper from "../../components/animations/MotionWrapper";
import SlideUp from "../../components/animations/SlideUp";
import FadeIn from "../../components/animations/FadeIn";

import ContainerBox from "../common/ContainerBox";
import SectionTitle from "../common/SectionTitle";

import EducationTimeline from "./EducationTimeline";
import ExperienceTimeline from "./ExperienceTimeline";
import CertificateCard from "./CertificateCard";
import resume from "../../assets/resume/Resume.pdf";

function ResumeSection() {
  return (
    <MotionWrapper>
      <ContainerBox
        id="resume"
      >
        <FadeIn>
          <SectionTitle
            subtitle="RESUME"
            title="Education & Experience"
            description="My educational background, professional journey, and certifications that demonstrate my passion for continuous learning and software development."
          />
        </FadeIn>

        <SlideUp delay={0.1}>
          <Grid
            container
            spacing={5}
          >
            
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <EducationTimeline />
            </Grid>  
            
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <ExperienceTimeline />
            </Grid>
            
          </Grid>
        </SlideUp>

        {/* <SlideUp delay={0.4}>
          <Box>
            <CertificateCard />
          </Box>
        </SlideUp> */}

        <FadeIn delay={0.6}>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mt: 2
            }}
          >
            <Button
              component="a"
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              size="large"
              startIcon={<DescriptionRoundedIcon />}
              sx={{
                px: 3,
                py: 1.5,
                borderRadius: 3
              }}
            >
              View Resume
            </Button>
          </Box>
        </FadeIn>
      </ContainerBox>
    </MotionWrapper>
  );
}

export default ResumeSection;