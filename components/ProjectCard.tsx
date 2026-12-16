import { statuses, type Project } from "@/lib/projects";
import { projectPath } from "@/lib/site";
export function Tags({ technologies }: { technologies: string[] }) {
  return (
    <div className="tags">
      {technologies.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}
export default function ProjectCard({
  project,
  number,
}: {
  project: Project;
  number: number;
}) {
  return (
    <article className="card">
      <div className="meta">
        PROJECT / {String(number).padStart(2, "0")}
        <span
          className="status"
          data-complete={statuses[project.status].complete}
        >
          {statuses[project.status].label}
        </span>
      </div>
      <h3>
        <a href={projectPath(project.slug)}>{project.title}</a>
      </h3>
      <p>{project.description}</p>
      <Tags technologies={project.technologies} />
      <details>
        <summary aria-label={`Technical details for ${project.title}`}>
          Technical details
        </summary>
        <p>{project.details}</p>
      </details>
    </article>
  );
}
