"use client";

import * as React from "react";
import { Card } from "../ui/Card";
import { LucideIcon } from "lucide-react";
import { clsx } from "clsx";

interface DashboardCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient?: string;
  actionText?: string;
  onClick?: () => void;
  badge?: string;
  className?: string;
}

export function DashboardCard({
  title,
  description,
  icon: Icon,
  gradient = "from-zinc-900/50 to-zinc-900/30",
  actionText,
  onClick,
  badge,
  className
}: DashboardCardProps) {
  return (
    <Card className={clsx("relative overflow-hidden group hover:shadow-lg transition-all duration-300", className)} glow>
      {/* Gradient Background */}
      <div className={clsx("absolute inset-0 bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-opacity duration-300", gradient)} />
      
      <div className="relative p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 rounded-xl bg-zinc-800/50 text-indigo-400 group-hover:scale-110 transition-transform duration-300">
            <Icon size={24} />
          </div>
          {badge && (
            <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full">
              {badge}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-zinc-400">
            {description}
          </p>
        </div>

        {/* Action */}
        {actionText && (
          <button
            onClick={onClick}
            className="mt-6 w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-indigo-600 text-white text-sm font-medium transition-colors duration-300 flex items-center justify-center gap-2"
          >
            {actionText}
          </button>
        )}
      </div>
    </Card>
  );
}
