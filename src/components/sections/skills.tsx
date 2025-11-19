"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Skills() {
  const allSkills = [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Vue.js",
    "Nuxt.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Redux Toolkit",
    "Vuex",
    "Node.js",
    "Java",
    "ShadCN UI",
    "Vuetify",
    "Bootstrap",
  ];

  const [displayedSkills, setDisplayedSkills] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const shuffled = [...allSkills].sort(() => Math.random() - 0.5);
      setDisplayedSkills(shuffled.slice(0, 8));
    }, 3000);

    // Initial set
    const shuffled = [...allSkills].sort(() => Math.random() - 0.5);
    setDisplayedSkills(shuffled.slice(0, 8));

    return () => clearInterval(interval);
  }, []);

  const skillCategories = [
    {
      title: "Frontend Technologies",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Bootstrap",
        "Tailwind CSS",
        "Vuetify",
        "ShadCN UI",
      ],
    },
    {
      title: "Frameworks & Libraries",
      skills: ["Vue.js", "Nuxt.js", "React.js", "Next.js"],
    },
    {
      title: "State Management",
      skills: ["Vuex", "Redux Toolkit"],
    },
    {
      title: "Programming Languages",
      skills: ["Java", "TypeScript"],
    },
  ];

  return (
    <section id="skills" className="container py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="text-sm md:text-base text-muted-foreground font-medium tracking-wide uppercase mb-4">
          My Skills
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          The Secret Sauce
        </h2>
      </motion.div>

      {/* Rotating Skills Display */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 min-h-[60px]">
          {displayedSkills.map((skill, idx) => (
            <motion.span
              key={`${skill}-${idx}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="bg-card p-6 rounded-lg border space-y-4 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

