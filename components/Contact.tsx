import { profile } from "@/lib/profile";
export default function Contact() {
  return (
    <section id="contact">
      <div className="contact">
        <div className="eyebrow">07 / Connect</div>
        <h2>Contact</h2>
        <p>
          I’m interested in entry-level cloud engineering, infrastructure
          security, and cloud administration opportunities, as well as
          connecting with engineers and mentors.
        </p>
        <div className="actions">
          <a className="btn primary" href={`mailto:${profile.email}`}>
            Email me
          </a>
          <a className="btn" href={profile.linkedin}>
            LinkedIn
          </a>
          <a className="btn" href={profile.github}>
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
