import { useEffect, useState } from "react";
import { alpha, useTheme } from "@mui/material/styles";

import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography
} from "@mui/material";

import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import resumePdf from "../../assets/resume/Resume.pdf";

import Logo from "./Logo";
import MobileDrawer from "./MobileDrawer";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Resume", id: "resume" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" }
];

function Navbar({ themeName, setThemeName}) {

  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [themeAnchorEl, setThemeAnchorEl] = useState(null);

  const openThemeMenu = (event) => {
    setThemeAnchorEl(event.currentTarget);
  };

  const closeThemeMenu = () => {
    setThemeAnchorEl(null);
  };

  useEffect(() => {
    let lastScrollY = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 40);

      if (currentScrollY < 80) {
        setShowNavbar(true);
      } else {
        setShowNavbar(currentScrollY < lastScrollY);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  useEffect(() => {
    const sections = navItems.map((item) =>
      document.getElementById(item.id)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0.15
      }
    );

    sections.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      sections.forEach((section) => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  const handleScroll = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          borderRadius: 0,
          transform: showNavbar
            ? "translateY(0)"
            : "translateY(-110%)",

          transition:
            "transform .35s ease, background-color .35s ease, backdrop-filter .35s ease",

          bgcolor: scrolled
            ? alpha(theme.palette.background.paper, 0.72)
            : "transparent",

          backdropFilter: scrolled
            ? "blur(18px) saturate(180%)"
            : "none",

          WebkitBackdropFilter: scrolled
            ? "blur(18px) saturate(180%)"
            : "none",

          boxShadow: scrolled
            ? `0 8px 30px ${alpha(theme.palette.common.black, 0.12)}`
            : "none",

          border: scrolled
            ? `1px solid ${alpha(theme.palette.common.white, 0.08)}`
            : "none",

          borderBottom: scrolled
            ? `1px solid ${alpha(theme.palette.divider, 0.6)}`
            : "none"
        }}
      >
        <Container
          maxWidth="lg"
          disableGutters
          sx={{py: 0.5}}
        >
          <Toolbar
            disableGutters
            sx={{
              height: 60,
              minHeight: 60,
              px: {
                xs: 2,
                sm: 3,
              },
              display: "flex",
              alignItems: "center"
            }}
          >
            {/* Logo */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5
              }}
            >
              <Logo />

              <IconButton
                onClick={openThemeMenu}
                sx={{
                  display: {
                    xs: "none",
                    lg: "flex"
                  },
                  width: 38,
                  height: 38,
                  borderRadius: 2.5,
                  border: "1px solid",
                  borderColor: "divider",
                  color: "primary.main",

                  "&:hover": {
                    bgcolor: "primary.main",
                    color: "#fff",
                    transform: "rotate(20deg)"
                  }
                }}
              >
                <PaletteRoundedIcon fontSize="small" />
              </IconButton>
            </Box>

            {/* Right Side */}
            <Box
              sx={{
                display: {
                  xs: "none",
                  lg: "flex"
                },

                alignItems: "center",

                ml: "auto",

                columnGap: 4
              }}
            >
              <Stack
                direction="row"
                spacing={4}
                alignItems="center"
                sx={{
                  height: 60
                }}
              >
                {navItems.map((item) => (
                  <Typography
                    key={item.id}
                    onClick={() =>
                      handleScroll(item.id)
                    }
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      height: "100%",

                      cursor: "pointer",
                      position: "relative",

                      fontWeight:
                        activeSection === item.id
                          ? 700
                          : 500,

                      color:
                        activeSection === item.id
                          ? "primary.main"
                          : "text.primary",

                      transition: ".3s",

                      "&::after": {
                        content: '""',
                        position: "absolute",
                        left: 0,
                        bottom: 10,
                        width:
                          activeSection === item.id
                            ? "100%"
                            : 0,
                        height: 2,
                        borderRadius: 10,
                        bgcolor: "primary.main",
                        transition: ".3s"
                      },

                      "&:hover": {
                        color: "primary.main"
                      },

                      "&:hover::after": {
                        width: "100%"
                      }
                    }}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Stack>
              <Button
                variant="contained"
                startIcon={<DownloadRoundedIcon />}
                component="a"
                href={resumePdf}
                download="Jayasai_Karthik_Resume.pdf"
                sx={{
                  px: 3,
                  py: 1,
                  borderRadius: 3,
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  boxShadow: 3,
                  whiteSpace: "nowrap",
                  transition: ".3s",

                  "&:hover": {
                    bgcolor: "primary.dark",
                    transform: "translateY(-2px)",
                    boxShadow: 6
                  }
                }}
              >
                Download CV
              </Button>
            </Box>

            {/* Mobile Menu */}
            <Stack
              direction="row"
              spacing={1}
              sx={{
                ml: "auto",
                display: {
                  xs: "flex",
                  lg: "none"
                }
              }}
            >
              <IconButton
                onClick={openThemeMenu}
                sx={{
                  width: 38,
                  height: 38,
                  border: "1px solid",
                  borderColor: "divider",
                  color: "primary.main",

                  "&:hover": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText"
                  }
                }}
              >
                <PaletteRoundedIcon fontSize="small" />
              </IconButton>

              <IconButton
                onClick={() => setOpen(true)}
                sx={{
                  color: "text.primary",
                  border: "1px solid",
                  borderColor: "divider",

                  "&:hover": {
                    bgcolor: "action.hover"
                  }
                }}
              >
                <MenuRoundedIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Menu
        anchorEl={themeAnchorEl}
        open={Boolean(themeAnchorEl)}
        onClose={closeThemeMenu}
        PaperProps={{
          sx: {
            mt: 1,
            borderRadius: 3,
            minWidth: 180,
            bgcolor: "background.paper",
            color: "text.primary",
            border: "1px solid",
            borderColor: "divider"
          }
        }}
      >
        <MenuItem
          selected={themeName === "dark"}
          onClick={() => {
            setThemeName("dark");
            closeThemeMenu();
          }}
          sx={{
            "&.Mui-selected": {
              bgcolor: "primary.main",
              color: "primary.contrastText"
            },
            "&.Mui-selected:hover": {
              bgcolor: "primary.dark"
            }
          }}
        >
          🌙 Dark
        </MenuItem>

        <MenuItem
          selected={themeName === "light"}
          onClick={() => {
            setThemeName("light");
            closeThemeMenu();
          }}
        >
          ☀️ Light
        </MenuItem>

        <MenuItem
          selected={themeName === "midnight"}
          onClick={() => {
            setThemeName("midnight");
            closeThemeMenu();
          }}
        >
          🌌 Midnight
        </MenuItem>

        <MenuItem
          selected={themeName === "neon"}
          onClick={() => {
            setThemeName("neon");
            closeThemeMenu();
          }}
        >
          💜 Neon
        </MenuItem>

        <MenuItem
          selected={themeName === "forest"}
          onClick={() => {
            setThemeName("forest");
            closeThemeMenu();
          }}
        >
          🌿 Forest
        </MenuItem>

        <MenuItem
          selected={themeName === "ocean"}
          onClick={() => {
            setThemeName("ocean");
            closeThemeMenu();
          }}
        >
          🌊 Ocean
        </MenuItem>
      </Menu>

      <MobileDrawer
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

export default Navbar;