import { createSlice } from "@reduxjs/toolkit";

import projectsData from "./projectsData";

const initialState = {
  projects: projectsData,
  activeCategory: "All"
};

const projectsSlice = createSlice({
  name: "projects",

  initialState,

  reducers: {
    setCategory(state, action) {
      state.activeCategory = action.payload;
    }
  }
});

export const {
  setCategory
} = projectsSlice.actions;

export default projectsSlice.reducer;