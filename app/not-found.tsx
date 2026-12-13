import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { Arrow } from "@/components/site-shell";

export default function NotFound() {
  return (
    <div className="frame inner-page">
      <PageIntro label="404" title="Page not found">The page may have moved or the link may be out of date.</PageIntro>
      <Link href="/projects" className="button">Browse projects <Arrow /></Link>
    </div>
  );
}
