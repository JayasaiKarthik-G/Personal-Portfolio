import { useDispatch, useSelector } from "react-redux";

import { Box, Button } from "@mui/material";

import { setCategory } from "../../features/projects/projectsSlice";
import { selectActiveCategory } from "../../features/projects/projectSelectors";

const categories = [
  "All",
  "Full Stack",
  "React",
  "Spring Boot",
  "JavaScript",
  "Bootstrap",
  "HTML & CSS"
];

function ProjectFilter() {
  const dispatch = useDispatch();

  const activeCategory = useSelector(selectActiveCategory);

  return (
    <Box
      display="flex"
      justifyContent="center"
      sx={{mb: 6}}
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 2,
          width: "100%"
        }}
      >
        {categories.map((category) => (
          <Button
            key={category}
            variant={
              activeCategory === category
                ? "contained"
                : "outlined"
            }
            onClick={() => dispatch(setCategory(category))}
            sx={{
              minWidth: {
                xs: "80px",
                sm: "100",
                md: "auto"
              },
              fontSize: "0.8rem",
              borderRadius: 1
            }}
          >
            {category}
          </Button>
        ))}
      </Box>
    </Box>
  );
}

export default ProjectFilter;