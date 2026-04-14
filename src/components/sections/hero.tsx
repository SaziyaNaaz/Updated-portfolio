"use client";

import { Mail, Linkedin, Github, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Seeded random number generator for consistent values
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function roundTo(value: number, decimals: number = 2): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

function getRandomValues(index: number) {
  const seed = index * 12345;
  return {
    x: roundTo(seededRandom(seed) * 100, 2),
    y: roundTo(seededRandom(seed + 1) * 100, 2),
    size: roundTo(seededRandom(seed + 2) * 8 + 10, 2),
    offset: roundTo(seededRandom(seed + 3) * 10 - 5, 2),
    duration: roundTo(seededRandom(seed + 4) * 10 + 10, 2),
    delay: roundTo(seededRandom(seed + 5) * 5, 2),
  };
}

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative w-full flex items-center justify-center min-h-screen overflow-hidden bg-background">
      {/* Star Particles Background */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(30)].map((_, i) => {
            const starValues = getRandomValues(i + 5000);
            return (
              <motion.div
                key={i}
                className="absolute bg-white rounded-full"
                style={{
                  width: `${Math.max(starValues.size / 3, 2)}px`,
                  height: `${Math.max(starValues.size / 3, 2)}px`,
                  left: `${starValues.x}%`,
                  top: `${starValues.y}%`,
                }}
                initial={{
                  opacity: starValues.size / 20,
                }}
                animate={{
                  opacity: [starValues.size / 20, starValues.size / 10, starValues.size / 20],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: starValues.duration,
                  repeat: Infinity,
                  delay: starValues.delay,
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </div>
      )}
      <div className="relative z-10 flex flex-col items-center w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-20">
        {/* Welcome Text */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-sm md:text-base text-yellow-400 font-medium tracking-wide uppercase mb-4"
        >
          WELCOME TO MY WORLD
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-center mb-4"
        >
          Hi, I&apos;m{" "}
          <span className="text-yellow-400">Saziya Naaz</span>
        </motion.h1>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-2xl md:text-3xl lg:text-4xl font-bold text-purple-400 text-center mb-12"
        >
          Frontend Developer
        </motion.h2>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative flex flex-col items-center z-10 mb-8"
        >
          {/* Glow effect behind image */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/40 to-black/30 blur-3xl rounded-full -z-10" />
          
          {/* Circular Image */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl z-10">
            <Image
              src="/port-prf.jpeg"
              alt="Saziya Naaz"
              fill
              className="object-contain"
              priority
            />
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg md:text-xl text-gray-300 max-w-4xl leading-relaxed text-center mb-8"
        >
          Innovative and result-driven <b>Frontend Developer</b> with experience since January 2024 till now a strong foundation in modern JavaScript frameworks, particularly Vue.js and Nuxt.js, bringing <b>2+ years of experience</b> in building dynamic and responsive web applications.
           Skilled in crafting clean, maintainable code and collaborating cross-functionally to deliver seamless UI/UX. Passionate about performance optimization, component-based architecture, and keeping up with the latest frontend trends.
        </motion.p>

        {/* Resume Link */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mb-8"
        >
          <Link
            href="https://drive.google.com/file/d/1OUxMdDkU30O_k4sR1pyFaEM3RLQIyLyA/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors text-lg md:text-xl font-medium"
          >
            View Resume
            <ExternalLink className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex items-center gap-6"
        >
          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-yellow-400 transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-6 w-6" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/saziya-naaz-676aa9282"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-yellow-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-6 w-6" />
          </Link>
          <Link
            href="mailto:saziyanaaz2306@gmail.com"
            className="text-white hover:text-yellow-400 transition-colors"
            aria-label="Email"
          >
            <Mail className="h-6 w-6" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

