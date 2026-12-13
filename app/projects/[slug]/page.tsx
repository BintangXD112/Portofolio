import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { PosDiagram } from "@/components/pos-diagram";
import { Arrow } from "@/components/site-shell";
import { profile } from "@/content/profile";
import { posProgression, projects, repositoryUrl } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/projects/[slug]">;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.name, project.summary, `/projects/${slug}`);
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[index + 1];
  const repository = repositoryUrl(project);

  return (
    <article className="frame inner-page">
      <Link href="/projects" className="text-link back-link"><span aria-hidden="true">←</span> All projects</Link>
      <PageIntro label={project.category} title={project.name}>{project.summary}</PageIntro>
      <div className="case-layout">
        <aside className="case-meta" aria-label="Project details">
          <dl>
            <div><dt>Stack</dt><dd>{project.stack.join(" / ")}</dd></div>
            <div>
              <dt>Repository</dt>
              <dd>{project.privateRepository ? `${project.repository} (private)` : <a href={repository} className="text-link">{project.repository} <Arrow external /></a>}</dd>
            </div>
          </dl>
        </aside>
        <div className="case-body">
          {slug === "sentosa-pos" && <PosDiagram />}
          {project.sections.map(({ title, body, sources }) => (
            <section key={title} className="case-section">
              <h2>{title}</h2>
              <p>{body}</p>
              {!project.privateRepository && (
                <ul className="source-list" aria-label={`Sources for ${title}`}>
                  {sources.map(({ label, path }) => <li key={path}><a href={`${repository}/blob/${project.branch}/${path}`}>{label} <Arrow external /></a></li>)}
                </ul>
              )}
            </section>
          ))}
          {slug === "sentosa-pos" && (
            <section className="case-section">
              <h2>Point-of-sale projects over time</h2>
              <p>These repositories revisit checkout and stock across cashier, cooperative, and school settings. Sentosa adds a branch-aware Go API. The list follows the order in which the repositories were created.</p>
              <ol className="progression-list">
                {posProgression.map(({ name, year, detail }) => (
                  <li key={name}>
                    <a href={`${profile.github}/${name}`}>{name} <Arrow external /></a>
                    <time dateTime={year}>{year}</time>
                    <p>{detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}
          <div className="case-next">
            <Link href={next ? `/projects/${next.slug}` : "/lab"} className="text-link">
              {next ? `Next project · ${next.name}` : "Explore the lab"} <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
