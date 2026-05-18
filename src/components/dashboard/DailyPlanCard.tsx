"use client";

import * as React from "react";
import { Card } from "../ui/Card";
import { Mic } from "lucide-react";

interface PlanItem {
  id: string;
  time: string;
  title: string;
  isToday?: boolean;
}

interface DailyPlanCardProps {
  items: PlanItem[];
}

export function DailyPlanCard({ items }: DailyPlanCardProps) {
  return (
    <Card className="p-6 h-full relative" glow>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">Upcoming Schedule</h3>
        {/* Assistant Button moved here for context in screenshot */}
        <button className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-colors">
          <Mic size={18} />
        </button>
      </div>

      <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-800">
        {items.map((item) => (
          <div key={item.id} className="relative pl-8 flex flex-col gap-1">
            {/* Timeline Dot */}
            <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-4 border-black ${item.isToday ? "bg-indigo-500" : "bg-zinc-600"}`} />
            
            <span className="text-xs font-medium text-zinc-500">
              {item.time}
            </span>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm hover:border-zinc-700 transition-colors">
              <p className="text-sm font-medium text-white">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
