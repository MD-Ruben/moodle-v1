"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  variant?: "default" | "glass" | "3d" | "gradient";
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({
  children,
  variant = "default",
  className,
  hover = true,
  onClick,
}: CardProps) {
  const variants = {
    default: "bg-white border border-gray-200 shadow-card",
    glass: "bg-white/80 backdrop-blur-xl border border-white/20",
    "3d": "bg-gradient-card shadow-card hover:shadow-card-hover",
    gradient:
      "bg-gradient-to-br from-primary-50 to-secondary-50 border border-primary-200/50",
  };

  const hoverEffects = hover
    ? "hover:shadow-card-hover transition-all duration-300"
    : "";

  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      className={cn(
        "rounded-xl p-6",
        variants[variant],
        hoverEffects,
        className
      )}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
