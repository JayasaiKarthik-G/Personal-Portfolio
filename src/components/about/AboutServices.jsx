import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography
} from "@mui/material";

import WebRoundedIcon from "@mui/icons-material/WebRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import DesignServicesRoundedIcon from "@mui/icons-material/DesignServicesRounded";

const services = [
  {
    id: 1,
    title: "Frontend Development",
    description:
      "Building responsive, modern and high-performance web applications using React, Redux Toolkit, Material UI, React Router and reusable component architecture.",
    icon: WebRoundedIcon
  },
  {
    id: 2,
    title: "Backend Development",
    description:
      "Developing secure RESTful APIs and scalable backend applications using Java, Spring Boot, Spring Data JPA, Hibernate, RESTful API's and MySQL.",
    icon: StorageRoundedIcon
  },
  {
    id: 3,
    title: "UI/UX Design",
    description:
      "Designing clean, responsive and user-friendly interfaces with modern layouts, smooth interactions and accessibility-focused user experiences.",
    icon: DesignServicesRoundedIcon
  }
];

function AboutServices() {
  return (
    <Box sx={{mt: 6}}>
      <Typography
        variant="h5"
        fontWeight={700}
        align="center"
        sx={{mb : 4}}
      >
        Services
      </Typography>

      <Grid container spacing={3}>
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <Grid
              key={service.id}
              size={{
                xs: 12,
                sm: 6,
                md: 4
              }}
            >
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 4,
                  p: 1,
                  transition: "all .35s ease",
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "background.paper",

                  "&:hover": {
                    transform: "translateY(-10px)",
                    borderColor: "primary.main",
                    boxShadow: (theme) => theme.shadows[8]
                  },

                  "&:hover .service-icon": {
                    color: "primary.main",
                    transform: "scale(1.12) rotate(8deg)"
                  }
                }}
              >
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      mb: 2.5
                    }}
                  >
                    <Icon
                      className="service-icon"
                      sx={{
                        fontSize: {
                          xs: 42,
                          md: 54
                        },
                        color: "text.secondary",
                        transition: "all .35s ease"
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h6"
                    fontWeight={700}
                    align="center"
                    gutterBottom
                  >
                    {service.title}
                  </Typography>

                  <Typography
                    align="center"
                    color="text.secondary"
                    sx={{
                      lineHeight: 1.8,
                      fontSize: {
                        xs: "0.92rem",
                        md: "0.98rem"
                      }
                    }}
                  >
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

export default AboutServices;