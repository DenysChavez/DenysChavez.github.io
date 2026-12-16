import { profile } from "@/lib/profile";
export default function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <div className="eyebrow">
            Cloud Computing | AWS Infrastructure | Infrastructure Security | SAP
            BTP
          </div>
          <h1 id="hero-title">
            Building secure
            <br />
            <span>systems.</span>
            <br />
            Learning by doing.
          </h1>
          <p className="lead">
            I’m Denys, a Cloud Computing student focused on AWS infrastructure,
            Linux, automation and infrastructure security, with additional
            training in SAP BTP.
          </p>
          <p>
            Philadelphia area, PA · Open to entry-level cloud engineering, cloud
            administration and infrastructure security roles.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              Explore my projects
            </a>
            <a className="btn" href={profile.resume}>
              View resume
            </a>
            <a className="btn" href={profile.github}>
              GitHub
            </a>
          </div>
        </div>
        <aside className="terminal" aria-label="Engineering focus">
          <div className="terminal-head">
            <span aria-hidden="true">● ● ●</span>
            <span>engineering / profile</span>
          </div>
          <div className="terminal-body">
            <div>
              <strong>$ focus</strong>
              <br />
              AWS · Linux · IAM · Networking
            </div>
            <div>
              <strong>$ approach</strong>
              <br />
              Design → Build → Secure → Validate
            </div>
            <div>
              <strong>$ current_projects</strong>
              <br />
              Raspberry Pi AI server
              <br />
              Family private cloud
            </div>
            <div>
              <strong>$ education</strong>
              <br />
              Cloud Computing · DCCC
              <br />
              Expected Spring 2027
            </div>
          </div>
        </aside>
      </section>
      <div className="stats">
        <div>
          <strong>AWS + Terraform</strong>
          <span>Infrastructure as code</span>
        </div>
        <div>
          <strong>Linux + Networking</strong>
          <span>Hands-on systems labs</span>
        </div>
        <div>
          <strong>SAP BTP</strong>
          <span>Platform fundamentals</span>
        </div>
      </div>
    </>
  );
}
