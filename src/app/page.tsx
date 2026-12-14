import { Capabilities } from "@/components/Capabilities";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Work } from "@/components/Work";

/**
 * Server Component. Only the header (theme, menu, active section) and the
 * copy-email button hydrate on the client.
 */
export default function Home() {
  return (
    <div className="page">
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Experience />
        <Capabilities />
        <Credentials />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
