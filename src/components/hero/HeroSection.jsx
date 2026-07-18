import { Box, Container, Grid } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import ScrollIndicator from "./ScrollIndicator";

import SlideUp from "../../components/animations/SlideUp";
import ZoomIn from "../../components/animations/ZoomIn";

function HeroSection() {
  const theme = useTheme();
  return (
    <Box
      id="home"
      sx={{
        width: "100%",
        maxWidth: "100%",
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: `linear-gradient(
          135deg,
          ${theme.palette.background.default} 0%,
          ${theme.palette.background.paper} 45%,
          ${theme.palette.background.default} 100%
        )`,
      }}
    >
      <HeroBackground />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          py: 5
        }}
      >
        <Grid
          container
          spacing={{ xs: 4, md: 5 }}
          alignItems="center"
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <SlideUp>
              <HeroContent />
            </SlideUp>
          </Grid>

          <Grid
            size={{ xs: 12, md: 6 }}
            display="flex"
            justifyContent="center"
          >
            <ZoomIn delay={0.2}>
              <HeroImage />
            </ZoomIn>
          </Grid>
        </Grid>
      </Container>

      <ScrollIndicator />
    </Box>
  );
}

export default HeroSection;