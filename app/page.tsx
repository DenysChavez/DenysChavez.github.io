import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Certifications from "@/components/Certifications";
import EngineeringNotes from "@/components/EngineeringNotes";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { profile } from "@/lib/profile";
import { origin, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  profile.name + " | Cloud Computing & Infrastructure Security",
  "Cloud Computing student at Delaware County Community College. Explore AWS infrastructure, Linux administration, security labs and SAP BTP training.",
  "/",
);

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: origin + "/",
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <div id="home">
      <Navbar />
      <main id="main" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Certifications />
        <EngineeringNotes />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
