import Link from "next/link";
import { PosDiagram } from "@/components/pos-diagram";
import { ProjectList } from "@/components/project-list";
import { Arrow } from "@/components/site-shell";
import { experience, interests, profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(`${profile.name} · ${profile.role}`, profile.tagline, "/", true);

export default function Home() {
  return (
    <div className="frame">
      <section className="hero" aria-labelledby="home-title">
        <div>
          <p className="eyebrow hero-role">{profile.role}</p>
          <h1 id="home-title">{profile.name}</h1>
          <p className="lede">{profile.tagline}</p>
          <div className="hero-actions">
            <Link href="#selected-work" className="button">Selected work <Arrow /></Link>
            <a href={profile.github} className="text-link">GitHub <Arrow external /></a>
          </div>
        </div>
        <div className="hero-figure"><PosDiagram /></div>
      </section>

      <section className="home-section" id="selected-work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <Link href="/projects" className="text-link">All projects <Arrow /></Link>
        </div>
        <ProjectList heading="h3" />
      </section>

      <section className="home-section split-section" aria-labelledby="interests-title">
        <div>
          <h2 id="interests-title">Engineering interests</h2>
          <Link href="/lab" className="text-link">Explore the lab <Arrow /></Link>
        </div>
        <dl className="interest-list">
          {interests.map(({ name, description }) => (
            <div key={name}><dt>{name}</dt><dd>{description}</dd></div>
          ))}
        </dl>
      </section>

      <section className="home-section split-section" aria-labelledby="experience-title">
        <div>
          <h2 id="experience-title">Experience</h2>
          <Link href="/about" className="text-link">About me <Arrow /></Link>
        </div>
        <ol className="experience-list">
          {experience.map(({ year, role, context }) => (
            <li key={year}><time dateTime={year}>{year}</time><div><h3>{role}</h3><p>{context}</p></div></li>
          ))}
        </ol>
      </section>

      <section className="contact-strip" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Have a project in mind?</h2>
          <p>Get in touch about software engineering work or collaboration.</p>
        </div>
        <Link href="/contact" className="button">Contact me <Arrow /></Link>
      </section>
    </div>
  );
}
