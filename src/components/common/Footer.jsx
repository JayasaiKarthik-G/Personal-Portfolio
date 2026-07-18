import {
  Box,
  Container,
  Divider,
  IconButton,
  Stack,
  Typography
} from "@mui/material";

import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";

import socialLinks from "../../features/links/socialLinks";
import { useTheme } from "@mui/material/styles";

function Footer() {
  const theme = useTheme();

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        borderTop: "1px solid",
        borderColor: "divider",
        background: `linear-gradient(
          180deg,
          ${theme.palette.background.paper},
          ${theme.palette.background.default}
        )`,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          spacing={3}
          alignItems="center"
        >
          <Typography
            variant="h4"
            fontWeight={600}
            sx={{
              fontSize: {
                xs: "1.4rem",
                sm: "1.5rem",
                md: "1.8rem"
              },
              background: `linear-gradient(
                90deg,
                ${theme.palette.primary.main},
                ${theme.palette.primary.light}
              )`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Jayasai Karthik
          </Typography>

          <Typography
            color="text.secondary"
            textAlign="center"
            maxWidth={650}
          >
            Passionate Full Stack Developer specializing in
            React, Redux Toolkit, Material UI, Java and
            Spring Boot. I enjoy building modern, scalable
            and user-friendly web applications.
          </Typography>

          <Stack
            direction="row"
            spacing={2}
          >
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <IconButton
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    color: "text.primary",
                    transition: "all .3s ease",

                    "&:hover": {
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      transform: "translateY(-4px)"
                    }
                  }}
                >
                  <Icon size={18} />
                </IconButton>
              );
            })}
          </Stack>

          <Divider flexItem />

          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: {
                xs: "column",
                sm: "row"
              },
              justifyContent: "space-between",
              alignItems: "center",
              gap: 1.5
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
              textAlign={{
                xs: "center",
                sm: "left"
              }}
            >
              © {new Date().getFullYear()} Jayasai Karthik. All
              Rights Reserved.
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              textAlign={{
                xs: "center",
                sm: "right"
              }}
            >
              Built with React.js & Material UI
            </Typography>
          </Box>
        </Stack>

        <IconButton
          onClick={scrollTop}
          sx={{
            position: "fixed",
            right: 30,
            bottom: 30,
            bgcolor: "primary.main",
            color: "primary.contrastText",
            boxShadow: 5,

            "&:hover": {
              bgcolor: "primary.dark"
            }
          }}
        >
          <KeyboardArrowUpRoundedIcon />
        </IconButton>
      </Container>
    </Box>
  );
}

export default Footer;