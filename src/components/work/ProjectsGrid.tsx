import ProjectCard from "./ProjectCard";
import FadeUp from "@/components/ui/FadeUp";

const projects = [
  {
    title: "Franklin Vance Warren Opportunity",
    tag: "Media Partnership",
    summary:
      "50+ year community action agency serving 4 counties across North Carolina.",
    description:
      "FVWO has been strengthening communities through Head Start, YouthBuild, Housing, and Weatherization programs for over half a century. 2 Kings Media started by covering their community festivals — and earned enough trust to become their full media partner. Today, we handle video production, event coverage, social media, and brand storytelling across all four counties they serve.",
    services: [
      "Video production & event coverage",
      "Social media management",
      "Brand storytelling & content",
      "Photography",
    ],
    highlights: [
      "4 counties served across NC",
      "Festival-to-partnership pipeline",
      "Ongoing multi-year engagement",
      "Community event documentation",
    ],
  },
  {
    title: "ElevIQ Foundation",
    tag: "Web & Brand Strategy",
    summary:
      "AI-powered soft-skills assessment nonprofit serving veterans, students, and underserved communities.",
    description:
      "ElevIQ Foundation uses artificial intelligence to assess and develop soft skills in populations that need it most — veterans transitioning to civilian careers, students entering the workforce, and underserved communities. 2 Kings Media was contracted for a full website rebuild, brand storytelling, and content strategy to communicate their mission and attract funding partners.",
    services: [
      "Website design & development",
      "Brand storytelling & messaging",
      "Content strategy",
      "Digital asset creation",
    ],
    highlights: [
      "First contracted client for 2KM web dev",
      "Full website rebuild (Next.js)",
      "AI-forward brand positioning",
      "Nonprofit stakeholder communications",
    ],
  },
];

export default function ProjectsGrid() {
  return (
    <div className="space-y-12">
      {projects.map((project, i) => (
        <FadeUp key={project.title} delay={i * 150}>
          <ProjectCard {...project} />
        </FadeUp>
      ))}
    </div>
  );
}
