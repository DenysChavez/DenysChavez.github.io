import { profile } from "@/lib/profile";
export default function Resume() {
  return (
    <section id="resume">
      <div className="eyebrow">06 / Background</div>
      <h2>Resume</h2>
      <div className="actions">
        <a className="btn primary" href={profile.resume}>
          View resume (PDF)
        </a>
        <a className="btn" href={profile.resume} download>
          Download PDF
        </a>
      </div>
    </section>
  );
}
