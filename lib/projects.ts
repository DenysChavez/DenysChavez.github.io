export interface Project {
  title: string
  slug: string
  description: string
  details: string
  technologies: string[]
  githubLink: string
  demoLink: string
  image?: string
}

export const projects: Project[] = [
  {
    title: "Client Inventory & Lead-Tracking Platform",
    slug: "client-inventory-lead-tracking-platform",
    description:
      "Serve as the sole technical point of contact for a custom-furniture business, taking a client relationship from discovery through launch and ongoing maintenance.",
    details:
      "Ran end-to-end discovery and documented a 20-section specification (user journeys, data model, UX, SEO, security) before any build work began. Designed an inventory data model tracking three product types (one-of-a-kind, limited-stock, made-to-order) and consolidated four separate inquiry flows into one unified lead-tracking pipeline. Automated owner notifications for every incoming lead with Resend and launched a live email-capture page ahead of the full release. Built the full-stack site on Next.js 16 and Payload CMS 3 with a Postgres (Neon) database and Vercel CI/CD, with fallback content so pages never break before real data exists.",
    technologies: [
      "Next.js 16",
      "Payload CMS 3",
      "PostgreSQL (Neon)",
      "Vercel CI/CD",
      "Resend",
      "TypeScript",
    ],
    githubLink: "https://github.com/DenysChavez",
    demoLink: "https://github.com/DenysChavez",
  },
  {
    title: "Secure AWS Environment with Automated Controls",
    slug: "secure-aws-environment-automated-controls",
    description:
      "Designed and deployed a private AWS environment with modular Terraform, replacing manual console setup with version-controlled, auditable infrastructure-as-code.",
    details:
      "Applied root cause analysis to a silent connectivity failure with no shell access: injected a diagnostic script, traced the cause to a misconfigured image filter, and implemented a one-line corrective fix. Replaced full administrator access with a least-privilege access policy, validated through four rounds of live testing to catch missing permissions before sign-off. Implemented access and data controls (zero inbound network exposure, encryption at rest, versioning) plus automated daily backups with tested restores. Set up proactive cost oversight with CloudWatch billing alarms and SNS alerts, plus on-demand teardown of the most expensive resources.",
    technologies: [
      "Terraform",
      "AWS IAM",
      "AWS S3",
      "CloudWatch",
      "SNS",
      "AWS Backup",
    ],
    githubLink: "https://github.com/DenysChavez",
    demoLink: "https://github.com/DenysChavez",
  },
]
