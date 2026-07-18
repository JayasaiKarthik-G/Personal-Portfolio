import { Grid } from "@mui/material";
import { useSelector } from "react-redux";

import ProjectCard from "./ProjectCard";
import EmptyProjects from "./EmptyProjects";

import {
  selectFilteredProjects
} from "../../features/projects/projectSelectors";

function ProjectGrid() {
  const projects = useSelector(
    selectFilteredProjects
  );

  return projects.length === 0 ? (
    <EmptyProjects />
  ) : (
    <Grid
      container
      spacing={4}
    >
      {projects.map((project, index) => (
        
        <Grid
          key={project.id}
          size={{
            xs: 12,
            sm: 6,
            lg: 4
          }}
        >
          <ProjectCard project={project} />
        </Grid>
        
      ))}
    </Grid>
  );
}

export default ProjectGrid;