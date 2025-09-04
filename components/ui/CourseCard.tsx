"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CourseCardProps {
  title: string;
  description: string;
  progress: number;
  color: string;
  icon: LucideIcon;
  className?: string;
  delay?: number;
}

export function CourseCard({
  title,
  description,
  progress,
  color,
  icon: Icon,
  className,
  delay = 0,
}: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className={cn("group", className)}
    >
      <div className="card-3d overflow-hidden">
        <div
          className={cn(
            "h-32 bg-gradient-to-r flex items-center justify-center",
            color
          )}
        >
          <Icon className="w-16 h-16 text-white opacity-90" />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-3 text-neutral-900">{title}</h3>
          <p className="text-neutral-600 mb-4">{description}</p>

          <div className="mb-4">
            <div className="flex justify-between text-sm text-neutral-500 mb-2">
              <span>Progression</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className={cn(
                  "h-2 bg-gradient-to-r rounded-full transition-all duration-1000",
                  color
                )}
                initial={{ width: 0 }}
                whileInView={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
              />
            </div>
          </div>

          <button className="w-full btn-outline group-hover:btn-primary transition-all duration-300">
            Continuer
          </button>
        </div>
      </div>
    </motion.div>
  );
}
