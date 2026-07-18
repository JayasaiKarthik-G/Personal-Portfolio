import {
  Box,
  Card,
  CardContent,
  Stack,
  Typography
} from "@mui/material";

import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";

import MotionWrapper from "../../components/animations/MotionWrapper";
import SlideUp from "../../components/animations/SlideUp";

import SocialLinks from "./SocialLinks";

const contactItems = [
  {
    title: "Email",
    value: "jayasaikarthik66@gmail.com",
    icon: <EmailRoundedIcon />
  },
  {
    title: "Phone",
    value: "+91 93472 07505",
    icon: <PhoneRoundedIcon />
  },
  {
    title: "Location",
    value: "Hyderabad, India",
    icon: <LocationOnRoundedIcon />
  }
];

function ContactInfo() {
  return (
    <MotionWrapper>
      <Stack spacing={3} sx={{mt: {md: 2}}}>
        {contactItems.map((item, index) => (
          <SlideUp key={item.title} delay={index * 0.15}>
            <Card
              key={item.title}
              elevation={0}
              sx={{
                borderRadius: 4,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                transition: ".35s",

                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: (theme) =>
                    `0 18px 35px ${theme.palette.primary.main}22`
                }
              }}
            >
              <CardContent>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >
                  <Box
                    sx={{
                      width: 55,
                      height: 55,
                      borderRadius: "50%",

                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",

                      bgcolor: (theme) => `${theme.palette.primary.main}20`,
                      color: "primary.main",

                      transition: ".35s ease",

                      ".MuiCard-root:hover &": {
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                        transform: "rotate(10deg) scale(1.12)",
                        boxShadow: (theme) =>
                          `0 10px 25px ${theme.palette.primary.main}66`
                      }
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Box>
                    <Typography
                      className="contact-title"
                      variant="subtitle2"
                      color="text.secondary"
                      sx={{
                        transition: ".3s",

                        ".MuiCard-root:hover &": {
                          color: "primary.main"
                        }
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      className="contact-value"
                      fontWeight={700}
                      color="text.primary"
                      sx={{
                        transition: ".3s"
                      }}
                    >
                      {item.value}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </SlideUp>
        ))}

        <SlideUp delay={0.5}>
          <SocialLinks />
        </SlideUp>
      </Stack>
    </MotionWrapper>
  );
}

export default ContactInfo;