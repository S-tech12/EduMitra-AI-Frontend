"use client";

import * as React from "react";
import { Card } from "../ui/Card";
import { LucideIcon, ArrowRight } from "lucide-react";

interface Activity {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  icon: LucideIcon;
  iconBg: string;
}

interface ActivityCardProps {
  activities: Activity[];
}

export function ActivityCard({ activities }: ActivityCardProps) {
  return (
    <Card className="p-6 h-full" glow>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">Recent Activity</h3>
        <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
          View All <ArrowRight size={14} />
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-zinc-900/50 transition-colors group">
            <div className={`p-2.5 rounded-xl ${activity.iconBg} text-white`}>
              <activity.icon size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white group-hover:text-indigo-400 transition-colors truncate">
                {activity.title}
              </p>
              <p className="text-xs text-zinc-500 truncate">
                {activity.subtitle}
              </p>
            </div>
            <span className="text-xs text-zinc-600 flex-shrink-0">
              {activity.time}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
