import { PageIntro } from "@/components/page-intro";
import { about, experience, profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

const description = "Software engineer in Indonesia, working from application interfaces toward backend systems, infrastructure, and developer tools.";
export const metadata = pageMetadata("About", description, "/about");

export default function AboutPage() {
  return (
    <div className="frame inner-page">
      <PageIntro title="About" label={profile.location}>{description}</PageIntro>
      <div className="about-layout">
        <section className="prose" aria-labelledby="path-title">
          <h2 id="path-title">From workflows to systems</h2>
          {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
        <section className="about-experience" aria-labelledby="about-experience-title">
          <h2 id="about-experience-title">Experience</h2>
          <ol className="experience-list">
            {experience.map(({ year, role, context }) => (
              <li key={year}><time dateTime={year}>{year}</time><div><h3>{role}</h3><p>{context}</p></div></li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
