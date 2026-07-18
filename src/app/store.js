import { configureStore } from "@reduxjs/toolkit";

import projectsReducer from "../features/projects/projectsSlice";
import skillsReducer from "../features/skills/skillsSlice";

const store = configureStore({
  reducer: {
    projects: projectsReducer,
    skills: skillsReducer
  }
});

export default store;