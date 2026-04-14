"use client";

import { motion } from "framer-motion";
import { Linkedin, Github, Mail } from "lucide-react";
import Link from "next/link";

export function About() {
  return (
    <section id="about" className="container py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        <p className="text-sm md:text-base text-muted-foreground font-medium tracking-wide uppercase mb-4">
          Know About Me
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          Frontend Developer and a little bit of everything
        </h2>
        
        <div className="space-y-6 text-muted-foreground mt-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl md:text-2xl leading-relaxed"
          >
            I&apos;m Saziya Naaz, a <b>proactive frontend developer</b> passionate about creating dynamic web experiences. From frontend to full-stack, I thrive on solving complex problems with clean, efficient code. My expertise spans Vue.js, Nuxt.js, React.js, and Next.js, and I&apos;m always eager to learn more.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xl md:text-2xl leading-relaxed"
          >
            I&apos;m a Frontend Developer based in Bhilai, Chhattisgarh, with
            over a year of experience building modern web applications. Since
            January 2024, I&apos;ve been crafting clean, maintainable code and
            collaborating with cross-functional teams to deliver seamless UI/UX
            experiences.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-2xl leading-relaxed"
          >
            When I&apos;m not immersed in work, I&apos;m exploring new ideas and staying curious. Life&apos;s about balance, and I love embracing every part of it. I believe in waking up each day eager to make a difference!
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex items-center gap-6 mt-8"
        >
          <Link
            href="https://www.linkedin.com/in/saziya-naaz-676aa9282"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-5 w-5" />
            <span>LinkedIn</span>
          </Link>
          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-5 w-5" />
            <span>GitHub</span>
          </Link>
          <Link
            href="mailto:saziyanaaz2306@gmail.com"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="h-5 w-5" />
            <span>Email</span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

