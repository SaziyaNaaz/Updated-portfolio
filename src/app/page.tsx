import { Header } from "@/components/header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { StarParticles } from "@/components/star-particles";

export default function Home() {
  return (
    <>
      <StarParticles />
      <Header />
      <main className="bg-slate-900 relative z-10">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
