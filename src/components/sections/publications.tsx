"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

export function Publications() {
  const publications = [
    {
      title: "Leveraging Artificial Intelligence for Industry Insights: Turning Data into Smart Decisions",
      journal: "IJRPR",
      date: "Jun '25",
      link: "https://ijrpr.com/uploads/V6ISSUE6/IJRPR48911.pdf",
    },
  ];

  return (
    <section id="publications" className="container py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        <p className="text-sm md:text-base text-muted-foreground font-medium tracking-wide uppercase mb-4">
          Research & Publications
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12">
          Publications
        </h2>

        <div className="space-y-8">
          {publications.map((publication, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold mb-2">
                    {publication.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                    <span className="text-lg md:text-xl font-medium">
                      {publication.journal}
                    </span>
                    <span className="text-base md:text-lg">•</span>
                    <span className="text-base md:text-lg">{publication.date}</span>
                  </div>
                </div>
                <Link
                  href={publication.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors font-medium"
                >
                  View Publication
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
