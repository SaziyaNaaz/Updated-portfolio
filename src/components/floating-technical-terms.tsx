"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

// Technical terms to display in the background
const technicalTerms = [
  "git pull",
  "CREATE DATABASE company",
  "Agile • Scrum • Kanban",
  "CI/CD Pipeline ✓",
  "$ docker build -t app:latest",
  "$ kubectl apply -f config",
  "CI/CD →",
  "$ python app.py",
  '"Communication = Key"',
  "Budget: On Track ✓",
  "Relational DB: MySQL • PostgreSQL",
  "CloudWatch • CloudTrail",
  "Lambda • Amplify • RDS",
  "CodeDeploy",
  "React • Vue • Next.js",
  "TypeScript • JavaScript",
  "npm install",
  "git commit -m",
  "API Integration",
  "Responsive Design",
  "REST API",
  "GraphQL",
  "MongoDB",
  "PostgreSQL",
  "AWS • Azure",
  "Docker • Kubernetes",
  "Git • GitHub",
  "Jest • Testing",
  "Webpack • Vite",
  "Tailwind CSS",
];

// Seeded random number generator for consistent values
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function roundTo(value: number, decimals: number = 1): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

export function FloatingTechnicalTerms() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const termPositions = useMemo(
    () =>
      technicalTerms.map((term, index) => {
        const seed = index * 12345;
        
        // Spread only on the right side (50-95% of viewport) to avoid text content area
        const startX = roundTo(seededRandom(seed) * 45 + 50, 1); // 50% to 95%
        const startY = roundTo(seededRandom(seed + 1) * 85 + 5, 1);
        
        // Large movement ranges - 30-50% of viewport
        const moveX1 = roundTo((seededRandom(seed + 2) * 30 + 20) * (seededRandom(seed + 3) > 0.5 ? 1 : -1), 1);
        const moveY1 = roundTo((seededRandom(seed + 4) * 30 + 20) * (seededRandom(seed + 5) > 0.5 ? 1 : -1), 1);
        const moveX2 = roundTo((seededRandom(seed + 6) * 30 + 20) * (seededRandom(seed + 7) > 0.5 ? 1 : -1), 1);
        const moveY2 = roundTo((seededRandom(seed + 8) * 30 + 20) * (seededRandom(seed + 9) > 0.5 ? 1 : -1), 1);
        
        const size = roundTo(seededRandom(seed + 10) * 8 + 14, 1);
        const duration = roundTo(seededRandom(seed + 11) * 30 + 40, 1); // Slower: 40-70 seconds
        const delay = roundTo(seededRandom(seed + 12) * 3, 1);
        
        // Calculate waypoints - keep on right side (50%+ of viewport)
        const x1 = Math.max(50, Math.min(98, startX + moveX1));
        const y1 = Math.max(2, Math.min(98, startY + moveY1));
        const x2 = Math.max(50, Math.min(98, startX + moveX2));
        const y2 = Math.max(2, Math.min(98, startY + moveY2));
        
        return {
          term,
          startX: `${startX}vw`,
          startY: `${startY}vh`,
          x1: `${x1}vw`,
          y1: `${y1}vh`,
          x2: `${x2}vw`,
          y2: `${y2}vh`,
          size: `${size}px`,
          duration,
          delay,
        };
      }),
    []
  );

  if (!mounted) return null;

  return (
    <div 
      className="absolute inset-0 overflow-visible pointer-events-none" 
      style={{ 
        zIndex: 1,
      }}
    >
      {termPositions.map((pos, index) => (
        <motion.div
          key={index}
          className="absolute font-mono whitespace-nowrap"
          style={{
            fontSize: pos.size,
            color: 'rgba(209, 213, 219, 0.7)', // gray-300 with 70% opacity
            left: 0,
            top: 0,
            textShadow: '0 0 4px rgba(0, 0, 0, 0.5)',
          }}
          initial={{
            x: pos.startX,
            y: pos.startY,
            opacity: 0.7,
          }}
          animate={{
            x: [pos.startX, pos.x1, pos.x2, pos.x1, pos.startX],
            y: [pos.startY, pos.y1, pos.y2, pos.y1, pos.startY],
            opacity: [0.7, 0.85, 0.9, 0.85, 0.7],
          }}
          transition={{
            duration: pos.duration,
            repeat: Infinity,
            delay: pos.delay,
            ease: "easeInOut",
          }}
        >
          {pos.term}
        </motion.div>
      ))}
    </div>
  );
}

