import Link from "next/link";
import { CommandShell } from "@/components/command-shell";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/data/projects";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a href="#content" className="skip-link">Skip to content</a>
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="Kushagra Saxena, home">
          <span className="brand-name">{profile.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link href="/#work">Work</Link><Link href="/#activity">Activity</Link><Link href="/#experience">Experience</Link><a href="https://github.com/kushagra0210" target="_blank" rel="noopener noreferrer">GitHub</a><a href="/kushagra-saxena-resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
        </nav>
        <div className="header-actions"><CommandShell /><ThemeToggle /><MobileNav /></div>
      </div>
    </header>
  );
}
