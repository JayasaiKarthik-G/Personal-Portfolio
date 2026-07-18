import { Button, Stack } from "@mui/material";

import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import resumePdf from "../../assets/resume/Resume.pdf";

function HeroButtons() {
  const handleHireMe = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ mt: 3 }}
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
          borderRadius: 3,
          textTransform: "none",
          fontWeight: 600
        }}
      >
        Download CV
      </Button>

      <Button
        variant="outlined"
        size="large"
        startIcon={<WorkRoundedIcon />}
        onClick={handleHireMe}
        sx={{
          px: 3,
          py: 1,
          borderRadius: 3,
          textTransform: "none",
          fontWeight: 600
        }}
      >
        Hire Me
      </Button>
    </Stack>
  );
}

export default HeroButtons;