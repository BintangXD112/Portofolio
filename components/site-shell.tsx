import Link from "next/link";
import { navigation, profile } from "@/content/profile";

export function Arrow({ external = false }: { external?: boolean }) {
  return <span aria-hidden="true" className="arrow">{external ? "↗" : "→"}</span>;
}

export function Header() {
  return (
    <header className="site-header">
      <div className="frame header-inner">
        <Link href="/" className="wordmark">
          <span className="monogram" aria-hidden="true">BC</span>
          <span>{profile.name}</span>
        </Link>
        <nav aria-label="Main navigation">
          <ul className="nav-list">
            {navigation.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame footer-inner">
        <span>{profile.name} <span className="footer-divider" aria-hidden="true">/</span> {profile.handle}</span>
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <a href={profile.github}>GitHub <Arrow external /></a>
          <a href={profile.linkedin}>LinkedIn <Arrow external /></a>
          <a href={`mailto:${profile.email}`}>Email <Arrow external /></a>
        </div>
      </div>
    </footer>
  );
}
