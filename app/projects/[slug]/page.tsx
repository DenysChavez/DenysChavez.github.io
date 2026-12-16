import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/lib/profile";
import { pageMetadata, projectPath } from "@/lib/site";
import { projects, statuses } from "@/lib/projects";
import { Tags } from "@/components/ProjectCard";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return pageMetadata(
    project.title + " | " + profile.name,
    project.description,
    projectPath(project.slug, true),
  );
}
export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  return (
    <main className="project">
      <Link href="/#projects">← All projects</Link>
      <section>
        <div className="eyebrow">{statuses[project.status].label}</div>
        <h1>{project.title}</h1>
        <p className="lead">{project.description}</p>
        <Tags technologies={project.technologies} />
        <h2>Technical details</h2>
        <p>{project.details}</p>
        <h2>Engineering takeaway</h2>
        <p>{project.takeaway}</p>
        <Link href="/#contact">Contact Denys</Link>
      </section>
    </main>
  );
}
