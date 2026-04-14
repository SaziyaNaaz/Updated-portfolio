"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

function getIconColor(): string {
  if (typeof window === "undefined") return "333333";
  const isDark =
    document.documentElement.classList.contains("dark") ||
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  return isDark ? "ffffff" : "333333";
}

function cdn(slug: string, color: string): string {
  return `https://cdn.simpleicons.org/${slug}/${color}`;
}

// Map display names to Simple Icons slugs
const SKILL_SLUGS: Record<string, string> = {
  JavaScript: "javascript",
  Java: "openjdk",
  TypeScript: "typescript",
  HTML: "html5",
  CSS: "sass",
  React: "react",
  "Next.js": "nextdotjs",
  "Vue.js": "vuedotjs",
  "Nuxt.js": "nuxt",
  "Tailwind CSS": "tailwindcss",
  Bootstrap: "bootstrap",
  "Redux Toolkit": "redux",
  Vuex: "vuedotjs",
  Vuetify: "vuetify",
  "ShadCN UI": "radixui",
};

function SkillIcon({ name, iconColor }: { name: string; iconColor: string }) {
  const slug = SKILL_SLUGS[name] || "simpleicons";
  const src = cdn(slug, iconColor);

  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      <Image
        src={src}
        alt={name}
        width={48}
        height={48}
        className="object-contain"
        unoptimized
      />
    </div>
  );
}

export function Skills() {
  const [iconColor, setIconColor] = useState("333333");

  useEffect(() => {
    setIconColor(getIconColor());
    const observer = new MutationObserver(() => setIconColor(getIconColor()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setIconColor(getIconColor());
    media.addEventListener("change", onChange);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", onChange);
    };
  }, []);

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["JavaScript", "Java", "TypeScript", "Python"],
    },
    {
      title: "Front-End",
      skills: [
        "HTML",
        "CSS",
        "React",
        "Next.js",
        "Vue.js",
        "Nuxt.js",
        "Tailwind CSS",
        "Bootstrap",
        "Vuetify",
        "ShadCN UI",
      ],
    },
    {
      title: "Store Management",
      skills: ["Redux Toolkit", "Vuex"],
    },
  ];

  return (
    <section id="skills" className="container py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 relative inline-block pb-2">
            My Skills
            <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400"></span>
          </h2>
        </motion.div>

        <div className="space-y-16">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="space-y-8"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-center pb-2">
              <span className="relative inline-block">
                {category.title}
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-purple-400"></span>
              </span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 justify-items-center">
              {category.skills.map((skill, sIdx) => (
                <motion.div
                  key={sIdx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: sIdx * 0.05 }}
                  className="bg-white dark:bg-gray-800 rounded-lg border-2 border-purple-400 p-4 flex flex-col items-center gap-3 w-full max-w-[140px] hover:shadow-lg transition-shadow hover:border-yellow-400"
                >
                  <SkillIcon name={skill} iconColor={iconColor} />
                  <span className="text-sm font-medium text-center">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  );
}
