import { PageIntro } from "@/components/page-intro";
import { Arrow } from "@/components/site-shell";
import { experiments } from "@/content/lab";
import { pageMetadata } from "@/lib/metadata";

const description = "Smaller experiments in boot code, command-line tools, and game server plugins.";
export const metadata = pageMetadata("Lab", description, "/lab");

export default function LabPage() {
  return (
    <div className="frame inner-page">
      <PageIntro title="Lab">{description}</PageIntro>
      <ul className="lab-list">
        {experiments.map(({ name, area, description, stack, links, note }) => (
          <li key={name}>
            <div>
              <p className="eyebrow">{area}</p>
              <h2>{name}</h2>
            </div>
            <div>
              <p>{description}</p>
              <p className="stack">{stack}</p>
              {links && <div className="lab-links">{links.map(({ label, href }) => <a key={href} href={href} className="text-link">{label} <Arrow external /></a>)}</div>}
              {note && <p className="stack">{note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
