"use client";

import * as React from "react";
import { Card } from "../ui/Card";
import { Sparkles, Lightbulb, TrendingUp } from "lucide-react";

export function AIPlannerInfo() {
  return (
    <div className="space-y-6">
      {/* AI Status Card */}
      <Card className="p-6 bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border-indigo-800/50" glow>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-indigo-600 text-white">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Smart AI Planner</h3>
            <p className="text-xs text-indigo-300">Active and ready</p>
          </div>
        </div>
        <p className="text-sm text-zinc-300">
          EduMitra uses advanced AI to analyze your weak topics and upcoming exam dates to create the most efficient study schedule possible.
        </p>
      </Card>

      {/* Quick Tips */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-zinc-400">Smart Recommendations</h4>
        
        <div className="flex gap-4 items-start p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
          <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-500 flex-shrink-0">
            <Lightbulb size={18} />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Space out your studies</p>
            <p className="text-xs text-zinc-500 mt-1">Our AI will automatically include breaks to prevent burnout.</p>
          </div>
        </div>

        <div className="flex gap-4 items-start p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
          <div className="p-2 rounded-lg bg-green-500/10 text-green-500 flex-shrink-0">
            <TrendingUp size={18} />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Focus on weak topics</p>
            <p className="text-xs text-zinc-500 mt-1">We prioritize subjects you found difficult in previous quizzes.</p>
          </div>
        </div>
      </div>

      {/* Preview Mockup */}
      <div className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-800 border-dashed text-center">
        <p className="text-sm text-zinc-500">Your generated timetable will appear here.</p>
      </div>
    </div>
  );
}
