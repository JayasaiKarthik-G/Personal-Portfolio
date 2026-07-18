import PropTypes from "prop-types";
import { useTheme } from "@mui/material/styles";

import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography
} from "@mui/material";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import { FaGithub } from "react-icons/fa";

function ProjectDialog({
  open,
  onClose,
  project
}) {
  const theme = useTheme();

  if (!project) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          borderRadius: {
            xs: 2,
            md: 4
          },
          width: {
            xs: "calc(100% - 20px)",
            sm: "90%",
            md: "100%"
          },
          m: {
            xs: 1,
            sm: 2
          },
          maxHeight: "90vh",
          overflow: "hidden",

          bgcolor: "background.paper",
          color: "text.primary"
        }
      }}
    >
      <DialogTitle
        sx={{
          pb: 2,
          fontWeight: 700,
          fontSize: {
            xs: "1.2rem",
            md: "1.5rem"
          }
        }}
      >
        {project.title}
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          px: {
            xs: 2,
            md: 4
          },

          "&::-webkit-scrollbar": {
            width: 8
          },

          "&::-webkit-scrollbar-track": {
            background: "transparent"
          },

          "&::-webkit-scrollbar-thumb": {
            borderRadius: 10,
            bgcolor: theme.palette.primary.main,
            background: theme.palette.primary.main
          },

          "&::-webkit-scrollbar-thumb:hover": {
            background: theme.palette.primary.dark
          }
        }}
      >
        <Box
          component="img"
          src={project.image}
          alt={project.title}
          sx={{
            width: "100%",
            height: {
              xs: 180,
              sm: 240,
              md: 350
            },
            objectFit: "cover",
            borderRadius: 3,
            mb: 3
          }}
        />

        <Typography
          variant="h6"
          fontWeight={700}
          gutterBottom
        >
          About Project
        </Typography>

        <Typography
          color="text.secondary"
          lineHeight={1.8}
          sx={{mb: 2}}
        >
          {project.description}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Typography
          variant="h6"
          fontWeight={700}
          gutterBottom
        >
          Technologies Used
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            mb: 3
          }}
        >
          {project.technologies.map((technology) => (
            <Chip
              key={technology}
              label={technology}
              size="small"
              color="primary"
              variant="outlined"
              sx={{
                height: 24,
                fontSize: "0.72rem",

                "& .MuiChip-label": {
                  px: 1
                }
              }}
            />
          ))}
        </Box>

        <Divider sx={{ mb: 2 }} />

        <Typography
          variant="h6"
          fontWeight={700}
          gutterBottom
        >
          Project Features
        </Typography>

        <Stack spacing={1.2}>
          {project.features.map((feature) => (
            <Typography
              key={feature}
              color="text.secondary"
            >
              • {feature}
            </Typography>
          ))}
        </Stack>
        
      </DialogContent>

      <DialogActions
        sx={{
          p: {
            xs: 2,
            md: 3
          },
          flexDirection: {
            xs: "column",
            sm: "row"
          },
          gap: 2,
          justifyContent: "space-between",
          alignItems: "stretch"
        }}
      >
        <Stack
          direction={{
            xs: "column",
            sm: "row"
          }}
          spacing={2}
          sx={{
            width: "auto"
          }}
        >
          <Button
            variant="contained"
            color="primary"
            startIcon={<FaGithub />}
            href={project.github}
            target="_blank"
            sx={{
              borderRadius: 1
            }}
          >
            GitHub
          </Button>

          <Button
            variant="outlined"
            color="primary"
            startIcon={<LaunchRoundedIcon />}
            href={project.live}
            target="_blank"
            sx={{
              borderRadius: 1,
            }}
          >
            Live Demo
          </Button>
        </Stack>

        <Button
          color="inherit"
          startIcon={<CloseRoundedIcon />}
          onClick={onClose}
          fullWidth
          sx={{
            width: {
              xs: "100%",
              sm: "auto"
            },
            borderRadius: 1
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

ProjectDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  project: PropTypes.shape({
    title: PropTypes.string,
    image: PropTypes.string,
    description: PropTypes.string,
    github: PropTypes.string,
    live: PropTypes.string,
    technologies: PropTypes.arrayOf(
      PropTypes.string
    )
  })
};

export default ProjectDialog;