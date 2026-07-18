import { useState } from "react";
import PropTypes from "prop-types";

import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography
} from "@mui/material";

import { FaGithub } from "react-icons/fa";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";

import ProjectDialog from "./ProjectDialog";

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card
        elevation={0}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          overflow: "hidden",
          transition: "all .35s ease",

          "&:hover": {
            transform: "translateY(-10px)",
            boxShadow: "0 20px 40px rgba(0,0,0,.15)"
          },

          "&:hover .project-title": {
            color: "primary.main"
          },

          "&:hover .project-image": {
            transform: "scale(1.05)"
          }
        }}
      >
        <CardMedia
          component="img"
          image={project.image}
          alt={project.title}
          className="project-image"
          sx={{
            height: {
              xs: 180,
              sm: 210,
              md: 220
            },
            objectFit: "cover",
            transition: ".4s ease"
          }}
        />

        <CardContent>
          <Typography
            className="project-title"
            variant="h5"
            fontWeight={700}
            gutterBottom
            sx={{
              transition: ".3s",
              fontSize: {
                xs: "1.2rem",
                md: "1.5rem"
              }
            }}
          >
            {project.title}
          </Typography>

          <Typography
            color="text.secondary"
            lineHeight={1.8}
            sx={{
              fontSize: {
                xs: ".9rem",
                md: "1rem"
              },
              mb: 1
            }}
          >
            {project.description}
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1
            }}
          >
            {project.technologies.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                color="primary"
                variant="outlined"
                sx={{
                  maxWidth: "100%"
                }}
              />
            ))}
          </Box>
        </CardContent>

        <CardActions
          sx={{
            mt: "auto",
            p: 2,
            display: "flex",
            flexWrap: "wrap",
            gap: 0.5,
            justifyContent: "center"
          }}
        >
          <Button
            startIcon={<VisibilityRoundedIcon />}
            onClick={() => setOpen(true)}
            variant="contained"
            size="small"
            sx={{
              fontSize: "0.8rem",
              borderRadius: 1,
              px: 2
            }}
          >
            Details
          </Button>

          <Button
            href={project.github}
            target="_blank"
            startIcon={<FaGithub />}
            variant="outlined"
            size="small"
            sx={{
              fontSize: "0.8rem",
              borderRadius: 1,
              px: 2
            }}
          >
            Code
          </Button>

          <Button
            href={project.live}
            target="_blank"
            startIcon={<LaunchRoundedIcon />}
            variant="outlined"
            size="small"
            sx={{
              fontSize: "0.8rem",
              borderRadius: 1,
              px: 2
            }}
          >
            Live
          </Button>
        </CardActions>
      </Card>

      <ProjectDialog
        open={open}
        onClose={() => setOpen(false)}
        project={project}
      />
    </>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.object.isRequired
};

export default ProjectCard;