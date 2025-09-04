"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  color: string;
  className?: string;
  delay?: number;
}

export function StatsCard({
  icon: Icon,
  value,
  label,
  color,
  className,
  delay = 0,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className={cn("relative group", className)}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
      <div
        className={cn(
          "relative bg-gradient-to-r rounded-2xl p-6 text-white text-center shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2",
          color
        )}
      >
        <Icon className="w-12 h-12 mx-auto mb-4 opacity-90" />
        <div className="text-3xl font-bold mb-2">{value}</div>
        <div className="text-sm opacity-90">{label}</div>
      </div>
    </motion.div>
  );
}
