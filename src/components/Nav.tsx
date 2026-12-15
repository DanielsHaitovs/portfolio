import { site } from "@/content/site";
import { LinkedInIcon } from "./LinkedInIcon";

export function Nav() {
  return (
    <nav>
      <a className="logo" href="#top" aria-label={`${site.name}, home`}>
        <i></i>
        <span>{site.handle}</span>
      </a>
      <div className="pills">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#faq">FAQ</a>
      </div>
      <div className="rt">
        <a href="#contact">Hire me</a>
        <a className="ic" href={site.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noopener noreferrer">
          <LinkedInIcon />
        </a>
      </div>
    </nav>
  );
}
