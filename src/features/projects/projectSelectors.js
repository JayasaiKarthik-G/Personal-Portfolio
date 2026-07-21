export const selectProjects = (state) =>
  state.projects.projects;

export const selectActiveCategory = (state) =>
  state.projects.activeCategory;

export const selectFilteredProjects = (state) => {
  const {
    projects,
    activeCategory
  } = state.projects;

  if (activeCategory === "All") {
    return projects;
  }

  return projects.filter((project) =>
    project.categories.includes(activeCategory)
  );
};