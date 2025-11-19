"use client";

import { Mail, Linkedin, Github } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FloatingTechnicalTerms } from "@/components/floating-technical-terms";

export function Hero() {
  return (
    <section className="relative w-full flex items-center justify-center min-h-screen overflow-hidden bg-slate-900">
      <FloatingTechnicalTerms />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-20">
        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col space-y-6 z-10 w-full"
        >
          {/* Welcome Text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-sm md:text-base text-yellow-400 font-medium tracking-wide uppercase"
          >
            WELCOME TO MY WORLD
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
          >
            Hi, I&apos;m{" "}
            <span className="text-yellow-400">Saziya Naaz</span>
          </motion.h1>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-2xl md:text-3xl lg:text-4xl font-bold text-purple-400"
          >
            Frontend Developer
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg md:text-xl text-gray-300 max-w-4xl leading-relaxed"
          >
            Innovative and result-driven Frontend Developer with experience since January 2024 till now a strong foundation in modern JavaScript frameworks, particularly Vue.js and Nuxt.js, bringing 1+ years of experience in building dynamic and responsive web applications. Skilled in crafting clean, maintainable code and collaborating cross-functionally to deliver seamless UI/UX. Passionate about performance optimization, component-based architecture, and keeping up with the latest frontend trends.
          </motion.p>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex items-center gap-6 pt-4"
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
        </motion.div>

        {/* Image Section with Glow Effect */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative flex justify-center z-10"
        >
          {/* Glow effect behind image */}
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-yellow-500/30 to-orange-500/20 blur-3xl rounded-full -z-10" />
          
          <div className="relative w-full max-w-md aspect-[3/4]">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-2xl blur-2xl" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/profile.png"
                alt="Saziya Naaz"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

