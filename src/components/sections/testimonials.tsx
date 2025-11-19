"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      quote:
        "Saziya is an exceptional frontend developer with a keen eye for detail. She transformed our design requirements into a robust, accessible platform that exceeded our expectations.",
      author: "Jennifer Wilson",
      role: "Founder • Blue Harbor Agency",
    },
    {
      quote:
        "Working with Saziya was a pleasure. She delivered our fully optimized site ahead of schedule with seamless integration. Her communication and professionalism are outstanding.",
      author: "Robert Johnson",
      role: "Startup Agency Owner",
    },
    {
      quote:
        "Saziya's React and Next.js skills are impressive. She's extremely responsive, efficient, and delivers high-quality work. If she says she can do it, she will, and it will be awesome.",
      author: "Chris Taylor",
      role: "Chairperson • Core Fitness Club",
    },
  ];

  return (
    <section id="testimonials" className="container py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="text-sm md:text-base text-muted-foreground font-medium tracking-wide uppercase mb-4">
          Testimonials
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          Word on the street about me
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="bg-card p-6 rounded-lg border space-y-4 hover:shadow-lg transition-shadow"
          >
            <Quote className="h-8 w-8 text-primary mb-2" />
            <p className="text-muted-foreground leading-relaxed">
              {testimonial.quote}
            </p>
            <div className="pt-4 border-t">
              <p className="font-semibold">{testimonial.author}</p>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

