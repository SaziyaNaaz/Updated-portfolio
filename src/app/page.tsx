import { Header } from "@/components/header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Publications } from "@/components/sections/publications";
import { Contact } from "@/components/sections/contact";
import { StarParticles } from "@/components/star-particles";

export default function Home() {
  return (
    <>
      <StarParticles />
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Publications />
        <Contact />
      </main>
    </>
  );
}
