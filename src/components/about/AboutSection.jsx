import { Box, Grid } from "@mui/material";

import ContainerBox from "../common/ContainerBox";
import SectionTitle from "../common/SectionTitle";

import AboutContent from "./AboutContent";
import AboutServices from "./AboutServices";
import AboutImage from "./AboutImage";

import FadeIn from "../animations/FadeIn";
import SlideUp from "../animations/SlideUp";
import ZoomIn from "../animations/ZoomIn";

function AboutSection() {
  return (
    <ContainerBox
      id="about"
      sx={{
        py: {
          xs: 8,
          md: 10
        }
      }}
    >
      <FadeIn>
        <SectionTitle
          subtitle="ABOUT ME"
          title="Know Me More"
          description="Passionate Full Stack Developer with expertise in React, Redux Toolkit, Material UI, Java and Spring Boot. I enjoy creating scalable applications with modern UI and clean architecture."
        />
      </FadeIn>

      <Grid
        container
        spacing={8}
        alignItems="center"
      >
        <Grid
          size={{
            xs: 12,
            md: 5
          }}
        >
          <ZoomIn delay={0.2}>
            <AboutImage />
          </ZoomIn>
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 7
          }}
        >
          <SlideUp delay={0.3}>
            <AboutContent />
          </SlideUp>
        </Grid>
      </Grid>

      {/* <Box sx={{ mt: 6 }}>
        <SlideUp delay={0.3}>
          <AboutServices />
        </SlideUp>
      </Box> */}
      
    </ContainerBox>
  );
}

export default AboutSection;