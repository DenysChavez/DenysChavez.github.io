import { profile } from "@/lib/profile";
export default function Navbar() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <nav aria-label="Main navigation">
          <a
            className="brand"
            href="#home"
            aria-label={`DC. ${profile.name} home`}
          >
            <span>DC.</span> {profile.name}
          </a>
          <div className="navlinks">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#notes">Notes</a>
            <a href="#resume">Resume</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>
    </>
  );
}
