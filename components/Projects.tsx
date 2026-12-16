import { projects } from "@/lib/projects";
import { profile } from "@/lib/profile";
import ProjectCard from "./ProjectCard";
export default function Projects() {
  return (
    <section id="projects">
      <div className="eyebrow">01 / Portfolio</div>
      <h2>Engineering projects</h2>
      <p>
        AWS labs, a cost investigation and ongoing work on home infrastructure
        and business systems.
      </p>
      <div className="grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            number={index + 1}
          />
        ))}
      </div>
      <div className="actions">
        <a className="btn" href={profile.github + "?tab=repositories"}>
          Explore GitHub repositories ↗
        </a>
      </div>
    </section>
  );
}
