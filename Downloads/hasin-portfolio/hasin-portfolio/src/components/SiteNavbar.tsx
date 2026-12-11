import { navItems } from "@/data/site";
import { profile } from "@/data/profile";
import { Navbar } from "./Navbar";

/** The site menu, filled from the content file. */
export function SiteNavbar({ base = "" }: { base?: "" | "/" }) {
  return (
    <Navbar
      base={base}
      items={navItems}
      name={profile.name}
      initials={profile.initials}
      resume={profile.links.resume}
      resumeLabel={profile.resumeButtonLabel}
    />
  );
}
