import {
  Box,
  Chip,
  Paper,
  Stack,
  Typography
} from "@mui/material";

import MotionWrapper from "../../components/animations/MotionWrapper";
import FadeIn from "../../components/animations/FadeIn";
import SlideUp from "../../components/animations/SlideUp";

import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import AccountBalanceRoundedIcon from "@mui/icons-material/AccountBalanceRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import GradeRoundedIcon from "@mui/icons-material/GradeRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import education from "../../features/resume/education";

function EducationTimeline() {
  return (
    <MotionWrapper>
    <Box>
      <FadeIn>
        <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>
          Education
        </Typography>
      </FadeIn>

      <Box
        sx={{
          position: "relative",
          pl: 2,
          "&::before": {
            content: '""',
            position: "absolute",
            left: 22,
            top: 0,
            bottom: 0,
            width: 3,
            borderRadius: 20,
            bgcolor: "primary.main",
            opacity: 0.3
          }
        }}
      >
        {education.map((item, index) => (
          <SlideUp key={item.id} delay={index * 0.1}>
            <Box
              key={item.id}
              sx={{
                position: "relative",
                mb: 4,
                "&:hover .timeline-icon": {
                  bgcolor: "primary.main",
                  color: "#000",
                  transform: "scale(1.15) rotate(12deg)",
                  boxShadow: "0 0 24px rgba(0,229,255,.65)"
                },
                "&:hover .timeline-paper": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 18px 40px rgba(0,0,0,.12)"
                }
              }}
            >
              <Box className="timeline-icon" sx={{
                position: "absolute",
                left: 6,
                top: 30,
                width: 34,
                height: 34,
                borderRadius: "50%",
                bgcolor: "background.paper",
                border: "3px solid",
                borderColor: "primary.main",
                color: "primary.main",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 2,
                transition: "all .35s ease",
                boxShadow: "0 4px 12px rgba(0,0,0,.12)"
              }}>
                <SchoolRoundedIcon fontSize="small" />
              </Box>

              <Paper
                className="timeline-paper"
                elevation={0}
                sx={{
                  ml: 4,
                  p: 3,
                  borderRadius: 4,
                  border: "1px solid",
                  borderColor: "divider",
                  transition: ".35s"
                }}
              >
                {/* HEADER */}
                <Stack>
                  <Box sx={{mb: 2}}>
                    <Typography
                      variant="h6"
                      fontWeight={700}
                      sx={{ lineHeight: 1.2 }}
                    >
                      {item.degree}
                    </Typography>

                    <Box
                      sx={{
                        mt: 2,
                        display: "inline-flex",
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 2,
                        bgcolor: "rgba(0,229,255,0.12)",
                        border: "1px solid",
                        borderColor: "primary.main",
                        color: "primary.main",
                        fontWeight: 600,
                        fontSize: "0.9rem"
                      }}
                    >
                      {item.institute}
                    </Box>
                  </Box>
                </Stack>

                {/* MODERN INFO ROWS */}
                <Stack spacing={1} sx={{ mb: 2 }}>
                  {[
                    [<MenuBookRoundedIcon fontSize="small" />, "Specialization", item.specialization],
                    [<GradeRoundedIcon fontSize="small" />, "CGPA / Percentage", item.percentage],
                    [<LocationOnRoundedIcon fontSize="small" />, "Location", item.location],
                    [<ScheduleRoundedIcon fontSize="small" />, "Duration", item.year]
                  ].map(([icon, label, value]) => (
                    <Stack
                      key={label}
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1}
                      alignItems={{ sm: "center" }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box sx={{ color: "primary.main", display: "flex" }}>
                          {icon}
                        </Box>

                        <Typography
                          sx={{
                            fontWeight: 800,
                            fontSize: "0.78rem",
                            letterSpacing: 0.8,
                            textTransform: "uppercase",
                            color: "primary.main"
                          }}
                        >
                          {label}
                        </Typography>
                      </Stack>

                      <Typography sx={{ color: "text.secondary", fontWeight: 500 }}>
                        {value}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>

                <Typography color="text.secondary" lineHeight={1.8}>
                  {item.description}
                </Typography>
              </Paper>
            </Box>
          </SlideUp>
        ))}
      </Box>
    </Box>
    </MotionWrapper>
  );
}

export default EducationTimeline;