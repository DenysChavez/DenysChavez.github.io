export const statuses = {
  lab: { label: "Completed lab", complete: true },
  investigation: { label: "Completed investigation", complete: true },
  ongoing: { label: "In progress", complete: false },
  development: { label: "In development", complete: false },
} as const;

export interface Project {
  title: string;
  slug: string;
  status: keyof typeof statuses;
  takeaway: string;
  description: string;
  details: string;
  technologies: string[];
}
export const projects: Project[] = [
  {
    title: "Secure AWS Infrastructure and VPC Networking",
    slug: "secure-aws-environment-automated-controls",
    status: "lab",
    takeaway:
      "A backup schedule answers when data is copied. A restore test checks whether that copy is usable. I tested restores as part of this lab.",
    description:
      "Built a private, Terraform-managed AWS environment with security, monitoring and backup controls.",
    details:
      "Implemented least-privilege permissions, encryption and automated backups. Used structured testing to validate controls and troubleshoot deployment issues.",
    technologies: [
      "VPC",
      "AWS IAM",
      "Terraform",
      "S3",
      "CloudWatch",
      "AWS Backup",
    ],
  },
  {
    title: "EC2 Web Server Without Inbound SSH using AWS Systems Manager",
    slug: "ec2-systems-manager",
    status: "lab",
    takeaway:
      "Opening the page in a browser verified the web server. Connecting through Session Manager verified a separate administrative path that required no SSH key.",
    description:
      "I launched an EC2 web server with the AWS CLI, verified it in a browser and managed it through AWS Systems Manager Session Manager without SSH keys.",
    details:
      "I configured a custom VPC with public and private subnets, route tables and an internet gateway. EC2 user data automated the web server installation at launch.",
    technologies: ["VPC", "EC2", "Session Manager", "AWS CLI", "User data"],
  },
  {
    title: "AWS IAM Security and Cost Governance",
    slug: "aws-iam-cost-governance",
    status: "investigation",
    takeaway:
      "The billing alert prompted the audit. Finding a leftover instance profile raised an access management question, but it did not establish the cause of the bill.",
    description:
      "An unexpected AWS billing alert led me to audit remaining resources. I found an IAM instance profile associated with a terminated EC2 instance.",
    details:
      "I used the AWS CLI to resolve a cleanup issue I couldn’t resolve in the console. I also identified overly broad permissions and potential privilege escalation risks, then explored least privilege and permissions boundaries.",
    technologies: ["IAM", "AWS CLI", "AWS Budgets", "Permissions boundaries"],
  },
  {
    title: "Personal AI Assistant Infrastructure using Raspberry Pi 5",
    slug: "raspberry-pi-ai-assistant",
    status: "ongoing",
    takeaway:
      "A DHCP reservation makes the device easier to locate. It does not guarantee that SSH is ready when the device first joins the network.",
    description:
      "I set up the operating system and SSH access on a Raspberry Pi 5. The self-hosted AI assistant is still planned.",
    details:
      "I configured network connectivity and a DHCP reservation. Investigating slow SSH connections helped me separate network reachability from SSH service availability.",
    technologies: ["Raspberry Pi 5", "Linux", "SSH", "DHCP"],
  },
  {
    title: "Family Private Cloud using Debian and Immich",
    slug: "family-private-cloud",
    status: "ongoing",
    takeaway:
      "Before storing family media, I need to distinguish available disk space from recoverable storage. Inspecting partitions was a first step. Backup and recovery testing remain ahead.",
    description:
      "I repurposed a gaming laptop as a dedicated Debian 12 server for a family photo and video library.",
    details:
      "I resolved initial boot issues, updated the system and inspected storage devices and partitions. I’m preparing the server for Immich. Deployment is still ahead.",
    technologies: ["Debian 12", "Linux storage", "Immich (planned)"],
  },
  {
    title: "Quinn Woodcrafting E-commerce and Business Systems",
    slug: "client-inventory-lead-tracking-platform",
    status: "development",
    takeaway:
      "A custom order starts with a conversation. The design needs to keep product information and customer inquiries connected while the storefront takes shape.",
    description:
      "I’m developing an e-commerce platform for a custom furniture business.",
    details:
      "The work covers business requirements, inventory management and customer inquiries. The full storefront is still in development.",
    technologies: ["Next.js", "TypeScript", "Payload CMS", "PostgreSQL"],
  },
];
