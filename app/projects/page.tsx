import { PageIntro } from "@/components/page-intro";
import { ProjectList } from "@/components/project-list";
import { pageMetadata } from "@/lib/metadata";

const description = "Retail software, timed exams, developer tooling, and a browser desktop experiment.";
export const metadata = pageMetadata("Projects", description, "/projects");

export default function ProjectsPage() {
  return (
    <div className="frame inner-page">
      <PageIntro title="Projects">{description}</PageIntro>
      <ProjectList />
    </div>
  );
}
