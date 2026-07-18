import HeroSection from "../components/hero/HeroSection";
import AboutSection from "../components/about/AboutSection";
import ResumeSection from "../components/resume/ResumeSection";
import SkillsSection from "../components/skills/SkillsSection";
import ProjectsSection from "../components/projects/ProjectsSection";
import ContactSection from "../components/contact/ContactSection";

function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ResumeSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}

export default Home;