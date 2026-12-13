import { PageIntro } from "@/components/page-intro";
import { Arrow } from "@/components/site-shell";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

const description = "Get in touch about software engineering work or a project you’d like to collaborate on.";
export const metadata = pageMetadata("Contact", description, "/contact");

const channels = [
  { name: "Email", detail: profile.email, href: `mailto:${profile.email}` },
  { name: "GitHub", detail: profile.handle, href: profile.github },
  { name: "LinkedIn", detail: profile.name, href: profile.linkedin },
];

export default function ContactPage() {
  return (
    <div className="frame inner-page">
      <PageIntro title="Contact">{description}</PageIntro>
      <ul className="contact-list">
        {channels.map(({ name, detail, href }) => (
          <li key={name}>
            <a href={href}><strong>{name}</strong><span>{detail}</span><Arrow external /></a>
          </li>
        ))}
      </ul>
    </div>
  );
}
