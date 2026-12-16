export default function Skills() {
  return (
    <section id="skills">
      <div className="eyebrow">02 / Toolkit</div>
      <h2>Technical skills</h2>
      <div className="skills">
        <article className="card">
          <h3>Cloud infrastructure</h3>
          <p>
            AWS EC2, VPC, S3, Systems Manager, CloudWatch and Backup. Azure
            fundamentals and coursework.
          </p>
        </article>
        <article className="card">
          <h3>Infrastructure security</h3>
          <p>
            IAM roles and policies, permission boundaries, least privilege,
            encryption, IMDSv2, network segmentation.
          </p>
        </article>
        <article className="card">
          <h3>Linux & networking</h3>
          <p>
            Debian, Raspberry Pi OS, SSH, CLI administration, IP addressing,
            routing and troubleshooting.
          </p>
        </article>
        <article className="card">
          <h3>Automation & DevOps</h3>
          <p>
            Terraform, Git, GitHub Actions, AWS CLI, Python, Docker
            fundamentals.
          </p>
        </article>
        <article className="card">
          <h3>SAP BTP</h3>
          <p>
            Global accounts, subaccounts, entitlements, role collections, Cloud
            Foundry and identity concepts.
          </p>
        </article>
        <article className="card">
          <h3>Business & development</h3>
          <p>
            Requirements discovery, technical specifications, data modeling,
            Next.js, TypeScript, PostgreSQL.
          </p>
        </article>
      </div>
    </section>
  );
}
