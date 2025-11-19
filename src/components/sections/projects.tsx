"use client";

import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";

export function Projects() {
  const projects = [
    {
      name: "AI Career Coach",
      description:
        "Personal project focused on career guidance using AI technology. Built with modern web technologies to provide intelligent career recommendations and guidance.",
      category: "Personal Project",
      tags: ["Next.js", "React", "TypeScript", "AI Integration", "Tailwind CSS"],
      image: "/project-placeholder.jpg",
      link: "#",
      github: "#",
    },
    {
      name: "Alumni Network System",
      description:
        "A comprehensive system to connect and manage alumni networks for educational institutions. Features include user profiles, event management, and networking capabilities.",
      category: "Personal Project",
      tags: ["Vue.js", "Nuxt.js", "Vuex", "Node.js", "MongoDB"],
      image: "/project-placeholder.jpg",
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
        className="mb-16"
      >
        <p className="text-sm md:text-base text-muted-foreground font-medium tracking-wide uppercase mb-4">
          Featured Case Studies
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          Curated work
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className={`order-2 ${idx % 2 === 0 ? "lg:order-1" : "lg:order-2"}`}>
                <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted border">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              
              <div className={`space-y-6 ${idx % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}>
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

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4">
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

