import { Box, Grid } from "@mui/material";
import { useSelector } from "react-redux";

import ContainerBox from "../common/ContainerBox";
import SectionTitle from "../common/SectionTitle";

import SkillCard from "./SkillCard";
import TechGrid from "./TechGrid";

import MotionWrapper from "../../components/animations/MotionWrapper";
import FadeIn from "../../components/animations/FadeIn";
import SlideUp from "../../components/animations/SlideUp";

import {
  selectSkills
} from "../../features/skills/skillSelectors";

function SkillsSection() {
  const skills = useSelector(selectSkills);

  return (
    <MotionWrapper>
      <ContainerBox
        id="skills"
        sx={{
          py: {
            xs: 8,
            md: 10
          }
        }}
      >
        <FadeIn>
          <SectionTitle
            subtitle="MY SKILLS"
            title="Technologies I Work With"
            description="A combination of frontend, backend, database and development tools that I use to build modern, scalable and high-performance web applications."
          />
        </FadeIn>

        <SlideUp delay={0.5}>
          <Grid
            container
            spacing={4}
          >
            {skills.map((skill, index) => (
              <Grid
                key={skill.id}
                size={{
                  xs: 12,
                  md: 6
                }}
              >
                <SkillCard skill={skill} />
              </Grid>
            ))}
          </Grid>
        </SlideUp>

        {/* <SlideUp delay={0.5}>
          <Box>
            <TechGrid />
          </Box>
        </SlideUp> */}

      </ContainerBox>
    </MotionWrapper>
  );
}

export default SkillsSection;