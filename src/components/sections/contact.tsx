"use client";

import { Mail, Phone, Linkedin, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

export function Contact() {
  const contactItems = [
    {
      icon: MapPin,
      label: "Location",
      value: "Bhilai, Chhattisgarh",
      href: null,
    },
    {
      icon: Mail,
      label: "Email",
      value: "saziyanaaz2306@gmail.com",
      href: "mailto:saziyanaaz2306@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "7509129078",
      href: "tel:7509129078",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "saziya-naaz",
      href: "https://www.linkedin.com/in/saziya-naaz-676aa9282",
    },
  ];

  return (
    <section id="contact" className="container py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-16">
          <p className="text-sm md:text-base text-muted-foreground font-medium tracking-wide uppercase mb-4">
            Let&apos;s Work Together
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I&apos;m available for full-time roles & freelance projects. I thrive on crafting dynamic web applications and delivering seamless user experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {contactItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-card p-6 rounded-lg border space-y-2 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-secondary rounded-lg">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground font-medium">
                      {item.label}
                    </p>
                    {item.href ? (
                      <Link
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-lg font-semibold hover:text-primary transition-colors block"
                      >
                        {item.value}
                      </Link>
                    ) : (
                      <p className="text-lg font-semibold">{item.value}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center"
        >
          <Button asChild size="lg" className="group">
            <Link href="mailto:saziyanaaz2306@gmail.com" className="flex items-center gap-2">
              Send Email
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

