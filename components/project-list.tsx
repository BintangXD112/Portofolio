import Link from "next/link";
import { projects } from "@/content/projects";
import { Arrow } from "./site-shell";

export function ProjectList({ heading: Heading = "h2" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="project-list">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link href={`/projects/${project.slug}`} className="project-row">
            <div className="project-heading">
              <p className="eyebrow">{project.category}</p>
              <Heading>{project.name}</Heading>
            </div>
            <div className="project-details">
              <p>{project.summary}</p>
              <p className="stack">{project.stack.join(" / ")}</p>
            </div>
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  );
}
