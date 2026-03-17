"use client";

import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function Projects() {
  const projects = [
    {
      name: "AI Career Coach",
      description:
        "A comprehensive AI-powered career development platform. Initially downloaded from the internet, I rebuilt this project according to my requirements with several customizations and improvements. I also removed some advanced features or functionalities to streamline the platform. Features personalized career guidance, interview preparation with role-specific questions, industry insights, and ATS-optimized resume creation.",
      category: "Personal Project",
      tags: ["Next.js", "React", "TypeScript", "AI Integration", "Tailwind CSS"],
      link: "https://ai-career-coach-j9xf.onrender.com/",
      github: "#",
    },
    {
      name: "Alumni Network System",
      description:
        "A comprehensive system to connect and manage alumni networks for educational institutions. Built during my vocational training period. Features include user profiles, event management, and networking capabilities. The project is currently not deployed yet.",
      category: "Personal Project",
      tags: [],
      link: "#",
      github: "#",
    },
  ];

  return (
    <section id="projects" className="container py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="text-sm md:text-base text-muted-foreground font-medium tracking-wide uppercase mb-4">
          Featured Case Studies
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          Curated work
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A collection of projects showcasing innovative web development and modern UI/UX design.
        </p>
      </motion.div>

      <div className="space-y-24">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="group"
          >
            <div className="grid grid-cols-1 gap-8 items-center max-w-2xl mx-auto">
              <div className="space-y-6 text-center">
                <div>
                  <span className="text-sm text-muted-foreground uppercase tracking-wide">
                    {project.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
                    {project.name}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 justify-center">
                  {project.link !== "#" && (
                    <Button variant="outline" asChild>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 group/link"
                      >
                        View Project
                        <ExternalLink className="h-4 w-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                      </a>
                    </Button>
                  )}
                  {project.github !== "#" && (
                    <Button variant="ghost" asChild>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-16 text-center"
      >
        <Button variant="outline" size="lg" asChild>
          <a href="#contact" className="flex items-center gap-2">
            See more projects
            <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
      </motion.div>
    </section>
  );
}

