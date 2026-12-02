import { profile } from "@/data/projects";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="shell footer-bar">
        <small>&copy; {new Date().getFullYear()}</small>
        <nav aria-label="Footer links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href="/kushagra-saxena-resume.pdf">Resume</a>
        </nav>
      </div>
    </footer>
  );
}
