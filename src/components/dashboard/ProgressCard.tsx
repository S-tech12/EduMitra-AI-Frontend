"use client";

import * as React from "react";
import { Card } from "../ui/Card";

interface ProgressCardProps {
  title: string;
  subtitle: string;
  percentage: number;
  color?: string;
}

export function ProgressCard({
  title,
  subtitle,
  percentage,
  color = "stroke-indigo-500"
}: ProgressCardProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <Card className="p-6 flex flex-col items-center justify-center text-center h-full" glow>
      <h3 className="text-sm font-medium text-zinc-400 mb-4">{title}</h3>
      
      {/* Circular Progress */}
      <div className="relative w-28 h-28 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            className="stroke-zinc-800"
            strokeWidth="8"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            className={clsx("transition-all duration-1000 ease-out", color)}
            strokeWidth="8"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        
        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-white">{percentage}%</span>
        </div>
      </div>

      <p className="text-xs text-zinc-500 mt-4">{subtitle}</p>
    </Card>
  );
}

// Helper for clsx if not imported
import { clsx } from "clsx";
