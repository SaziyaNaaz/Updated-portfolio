"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Seeded random number generator for consistent values between server and client
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Helper to round to fixed decimal places for consistency
function roundTo(value: number, decimals: number = 2): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

// Generate consistent random values based on index
function getRandomValues(index: number) {
  const seed = index * 12345; // Use index as seed multiplier
  return {
    x: roundTo(seededRandom(seed) * 100, 2),
    y: roundTo(seededRandom(seed + 1) * 100, 2),
    size: roundTo(seededRandom(seed + 2) * 8 + 10, 2),
    offset: roundTo(seededRandom(seed + 3) * 10 - 5, 2),
    duration: roundTo(seededRandom(seed + 4) * 10 + 10, 2),
    delay: roundTo(seededRandom(seed + 5) * 5, 2),
  };
}

export function StarParticles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(50)].map((_, i) => {
        const starValues = getRandomValues(i + 1000); // Offset seed to avoid conflicts
        return (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            initial={{
              x: starValues.x * (typeof window !== "undefined" ? window.innerWidth : 1920) / 100,
              y: starValues.y * (typeof window !== "undefined" ? window.innerHeight : 1080) / 100,
              opacity: starValues.size / 20, // Use size value for opacity (normalized)
            }}
            animate={{
              opacity: [starValues.size / 20, starValues.size / 10, starValues.size / 20],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: starValues.duration / 2,
              repeat: Infinity,
              delay: starValues.delay,
            }}
          />
        );
      })}
    </div>
  );
}

