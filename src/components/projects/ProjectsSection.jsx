import { useState } from "react";

import ContainerBox from "../common/ContainerBox";
import SectionTitle from "../common/SectionTitle";

import ProjectFilter from "./ProjectFilter";
import ProjectGrid from "./ProjectGrid";

import MotionWrapper from "../../components/animations/MotionWrapper";
import FadeIn from "../../components/animations/FadeIn";
import SlideUp from "../../components/animations/SlideUp";

const projectCategories = [
  "All",
  "React",
  "Java",
  "Bootstrap",
  "Java script",
  "Spring Boot",
  "Full Stack"
];

function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <MotionWrapper>
      <ContainerBox
        id="projects"
        sx={{
          py: {
            xs: 8,
            md: 10
          }
        }}
      >
        <FadeIn>
          <SectionTitle
            subtitle="MY PROJECTS"
            title="Featured Projects"
            description="A collection of projects demonstrating my expertise in frontend, backend and full stack development using modern technologies."
          />
        </FadeIn>

        <SlideUp delay={0.15}>
          <ProjectFilter
            categories={projectCategories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </SlideUp>

        <SlideUp delay={0.3}>
          <ProjectGrid
            activeCategory={activeCategory}
          />
        </SlideUp>
      </ContainerBox>
    </MotionWrapper>
  );
}

export default ProjectsSection;