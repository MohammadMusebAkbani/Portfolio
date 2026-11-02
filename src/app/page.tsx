import { getPublishedProjects } from "@/data/projects";
import { getResumeUrl } from "@/lib/resume";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Experience } from "@/components/sections/Experience";
import { DevelopmentApproach } from "@/components/sections/DevelopmentApproach";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  const projects = getPublishedProjects();

  return (
    <>
      <Hero projectCount={projects.length} resumeUrl={getResumeUrl()} />
      <FeaturedProjects projects={projects} />
      <Expertise />
      <About />
      <Experience />
      <DevelopmentApproach />
      <Contact />
    </>
  );
}
