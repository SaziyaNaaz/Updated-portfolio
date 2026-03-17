"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container relative flex h-14 items-center justify-between">
        <nav className="hidden md:flex items-center gap-6 absolute left-1/2 transform -translate-x-1/2">
          <Link
            href="#about"
            className="text-lg font-medium transition-colors hover:text-primary"
          >
            About
          </Link>
          <Link
            href="#experience"
            className="text-lg font-medium transition-colors hover:text-primary"
          >
            Experience
          </Link>
          <Link
            href="#publications"
            className="text-lg font-medium transition-colors hover:text-primary"
          >
            Publications
          </Link>
          <Link
            href="#skills"
            className="text-lg font-medium transition-colors hover:text-primary"
          >
            Skills
          </Link>
          <Link
            href="#projects"
            className="text-lg font-medium transition-colors hover:text-primary"
          >
            Projects
          </Link>
          <Link
            href="#contact"
            className="text-lg font-medium transition-colors hover:text-primary"
          >
            Contact
          </Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

