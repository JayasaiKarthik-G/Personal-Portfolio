import PropTypes from "prop-types";

import {
  Box,
  Button,
 Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography
} from "@mui/material";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";

import resumePdf from "../../assets/resume/Resume.pdf";
import socialLinks from "../../features/links/socialLinks";

const menuItems = [
  {
    title: "Home",
    id: "home"
  },
  {
    title: "About",
    id: "about"
  },
  {
    title: "Resume",
    id: "resume"
  },
  {
    title: "Skills",
    id: "skills"
  },
  {
    title: "Projects",
    id: "projects"
  },
  {
    title: "Contact",
    id: "contact"
  }
];

function MobileDrawer({
  open,
  onClose
}) {
  const handleNavigate = (id) => {
    onClose();

    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 250);
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 270,
          bgcolor: "background.default",
          color: "text.primary",
          borderLeft: "1px solid",
          borderColor: "divider",
          borderRadius: 0
        }
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2,
          py: 2
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{
            background: (theme) =>
            `linear-gradient(
              90deg, 
              ${theme.palette.primary.light}, 
              ${theme.palette.primary.main}
            )`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}
        >
          Jayasai
        </Typography>

        <IconButton
          onClick={onClose}
          sx={{
            border: "1px solid",
            borderColor: "divider"
          }}
        >
          <CloseRoundedIcon />
        </IconButton>
      </Box>

      <Divider />

      {/* Menu */}
      <List
        sx={{
          px: 2,
          py: 1.5
        }}
      >
        {menuItems.map((item) => (
          <ListItemButton
            key={item.id}
            onClick={() =>
              handleNavigate(item.id)
            }
            sx={{
              mb: 1,
              py: 0.5,
              borderRadius: 3,
              transition: ".3s",

              "&:hover": {
                bgcolor: "primary.main",
                color: "primary.contrastText",
                transform: "translateX(6px)"
              }
            }}
          >
            <ListItemText
              primary={item.title}
              primaryTypographyProps={{
                fontWeight: 500
              }}
            />
          </ListItemButton>
        ))}
      </List>

      {/* Download CV */}
      <Box
        sx={{
          px: 3,
          pb: 2
        }}
      >
        <Button
          fullWidth
          variant="contained"
          startIcon={<DownloadRoundedIcon />}
          component="a"
          href={resumePdf}
          download="Jayasai_Karthik_Resume.pdf"
          sx={{
            py: 0.8,
            borderRadius: 3,
            bgcolor: "primary.main",
            color: "primary.contrastText",
            boxShadow: 3,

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

      <Box sx={{ flexGrow: 1 }} />

      <Divider />

      {/* Social */}
      <Stack
        direction="row"
        spacing={1}
        justifyContent="center"
        sx={{
          py: 2,
          px: 1
        }}
      >
        {socialLinks.map((item) => {
          const Icon = item.icon;

          return (
            <IconButton
              key={item.id}
              component="a"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                width: 36,
                height: 36,
                color: "primary.main",
                border: "1px solid",
                borderColor: "divider",
                transition: ".3s",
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

    </Drawer>
  );
}

MobileDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired
};

export default MobileDrawer;