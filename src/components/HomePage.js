import React from "react";
import ProjectSection from "./ProjectSection";
import BlogSection from "./BlogSection";
import SkillsSection from "./SkillsSection";
import RecommendationSection from "./RecommendationSection";
import Title from "./Title";
import About from "./About";

function HomePage() {
  return (
    <div>
      <Title name="Shabaabuddin S" leadText="I am a freelance developer" />
      {/* <RecommendationSection /> */}
      <SkillsSection />
      <ProjectSection />
      <About />
      {/* <BlogSection /> */}
    </div>
  );
}

export default HomePage;
