"use client"

import {motion} from "framer-motion"
import {Download} from "lucide-react"

const Resume = () => {
  return (
    <section id="resume" className="py-16 bg-surface">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.h2
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.5}}
          className="text-3xl font-bold mb-12 text-text-primary"
        >
          Resume
        </motion.h2>
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.5, delay: 0.2}}
        >
          <a
            href="/Denys_Chavez-Fuentes_Resume.pdf"
            download
            className="inline-flex items-center gap-2 bg-primary text-surface px-6 py-3 rounded-lg hover:bg-primary-hover transition-colors mb-8 font-medium"
          >
            <Download size={20} />
            Download Resume
          </a>
        </motion.div>
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.5, delay: 0.4}}
          className="bg-background rounded-lg shadow-md p-6 border border-border"
        >
          <h3 className="text-xl font-semibold text-text-primary mb-4">
            Resume Snapshot
          </h3>
          <ul className="space-y-3 text-left text-text-secondary">
            <li>
              SAP BTP Fundamentals credentials (Levels 1&ndash;2): Cockpit,
              account/subaccount structure, IAS/IPS identity & access
              management, Cloud Foundry orgs & spaces
            </li>
            <li>
              Ran end-to-end discovery for a small business and documented a
              20-section functional & technical specification before any
              build work began
            </li>
            <li>
              Designed an inventory data model and consolidated four inquiry
              flows into one unified lead-tracking pipeline
            </li>
            <li>
              Deployed a private AWS environment with modular Terraform,
              least-privilege IAM, encryption at rest, and automated,
              tested backups
            </li>
            <li>
              Methodical root-cause problem solver &mdash; validates every fix
              through structured, repeated testing
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

export default Resume
