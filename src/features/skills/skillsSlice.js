import { createSlice } from "@reduxjs/toolkit";

import skillsData from "./skillsData";

const initialState = {
  skills: skillsData
};

const skillsSlice = createSlice({
  name: "skills",

  initialState,

  reducers: {
    updateSkill(state, action) {
      const {
        categoryId,
        skillName,
        value
      } = action.payload;

      const category = state.skills.find(
        (item) => item.id === categoryId
      );

      if (!category) {
        return;
      }

      const skill = category.items.find(
        (item) => item.name === skillName
      );

      if (skill) {
        skill.value = value;
      }
    }
  }
});

export const {
  updateSkill
} = skillsSlice.actions;

export default skillsSlice.reducer;