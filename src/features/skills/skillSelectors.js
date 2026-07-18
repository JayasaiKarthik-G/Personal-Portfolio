export const selectSkills = (state) =>
  state.skills.skills;

export const selectFrontendSkills = (state) =>
  state.skills.skills.find(
    (item) => item.title === "Frontend"
  );

export const selectBackendSkills = (state) =>
  state.skills.skills.find(
    (item) => item.title === "Backend"
  );