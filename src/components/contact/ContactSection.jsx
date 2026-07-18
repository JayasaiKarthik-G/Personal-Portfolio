import { Box, Grid } from "@mui/material";

import ContainerBox from "../common/ContainerBox";
import SectionTitle from "../common/SectionTitle";

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import ContactMap from "./ContactMap";

import MotionWrapper from "../../components/animations/MotionWrapper";
import FadeIn from "../../components/animations/FadeIn";
import SlideUp from "../../components/animations/SlideUp";

function ContactSection() {
  return (
    <MotionWrapper>
      <FadeIn>
        <ContainerBox
          id="contact"
          sx={{
            py: {
              xs: 8,
              md: 10
            }
          }}
        >
          <SectionTitle
            subtitle="CONTACT"
            title="Let's Work Together"
            description="Have a project in mind or want to collaborate? Feel free to get in touch. I'll get back to you as soon as possible."
          />

          <Grid
            container
            spacing={5}
            alignItems="stretch"
          >
            <Grid
              size={{
                xs: 12,
                md: 5
              }}
            >
              <ContactInfo />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 7
              }}
            >
              <ContactForm />
            </Grid>
          </Grid>

          {/* <SlideUp delay={0.4}>
            <Box>
              <ContactMap />
            </Box>
          </SlideUp> */}

        </ContainerBox>
      </FadeIn>
    </MotionWrapper>
  );
}

export default ContactSection;