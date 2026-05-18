import * as React from "react";
import { Card } from "../ui/Card";
import { ProgressBar } from "../ui/ProgressBar";
import { TimetableResponse } from "@/src/services/timetable.service";
import { Calendar, BookOpen, Clock, ChevronRight, Sparkles, AlertCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface TimetableCardProps {
  timetable: TimetableResponse;
}

export function TimetableCard({ timetable }: TimetableCardProps) {
  // 1. Calculate overall progress percentage
  let totalTasks = 0;
  let completedTasks = 0;

  timetable.generatedTimetable.forEach(day => {
    day.tasks.forEach(task => {
      if (task.type !== 'Exam') {
        totalTasks++;
        if (task.completed) {
          completedTasks++;
        }
      }
    });
  });

  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // 2. Calculate remaining days to nearest exam
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  let daysRemaining = 0;
  let isExamOver = true;
  
  if (timetable.nearestExamDate) {
    const examDate = new Date(timetable.nearestExamDate);
    examDate.setHours(0, 0, 0, 0);
    const diff = examDate.getTime() - today.getTime();
    daysRemaining = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    isExamOver = examDate.getTime() < today.getTime();
  }

  const createdDateStr = new Date(timetable.generatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const nextExamDateStr = timetable.nearestExamDate 
    ? new Date(timetable.nearestExamDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : 'N/A';

  return (
    <Link href={`/timetable/${timetable._id}`} className="block group">
      <motion.div
        whileHover={{ scale: 1.015, y: -2 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Card 
          className="p-5 bg-zinc-950/40 border border-zinc-800/40 hover:border-zinc-700/60 rounded-2xl transition-all duration-300 relative overflow-hidden flex justify-between items-center gap-4"
          glow
        >
          {/* Decorative glow background */}
          <div className="absolute -left-16 -top-16 w-32 h-32 rounded-full bg-indigo-500/5 blur-2xl pointer-events-none group-hover:bg-indigo-500/10 transition-colors" />

          {/* Left Details block */}
          <div className="flex-1 space-y-4 min-w-0">
            {/* Title & Created Date */}
            <div className="space-y-0.5">
              <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest block">
                {timetable.subjects.length} Subjects Schedule
              </span>
              <h3 className="text-md font-extrabold text-white group-hover:text-indigo-300 transition-colors truncate">
                {timetable.timetableName}
              </h3>
              <p className="text-[10px] text-zinc-500 font-medium">Created on {createdDateStr}</p>
            </div>

            {/* Meta Tags Row */}
            <div className="flex flex-wrap gap-2 text-[10px] font-bold text-zinc-400">
              <span className="flex items-center gap-1 bg-zinc-900/60 border border-zinc-850 px-2 py-0.5 rounded-lg">
                <BookOpen size={10} className="text-indigo-400" />
                <span>{timetable.subjects.length} Papers</span>
              </span>
              {timetable.nearestExamDate && (
                <span className="flex items-center gap-1 bg-zinc-900/60 border border-zinc-850 px-2 py-0.5 rounded-lg">
                  <Calendar size={10} className="text-amber-400" />
                  <span>Next: {nextExamDateStr}</span>
                </span>
              )}
              <span className={`flex items-center gap-1 px-2 py-0.5 rounded-lg border ${
                daysRemaining === 0 
                  ? "bg-rose-500/10 border-rose-500/20 text-rose-400"
                  : daysRemaining <= 3 
                    ? "bg-amber-500/10 border-amber-500/20 text-amber-400 animate-pulse"
                    : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
              }`}>
                <Clock size={10} />
                <span>
                  {daysRemaining === 0 
                    ? "Exam Today! 📝" 
                    : `${daysRemaining} Days Left`
                  }
                </span>
              </span>
            </div>

            {/* Progress Bar Widget */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between items-baseline text-[10px] font-bold text-zinc-400">
                <span>Overall Syllabus Completion</span>
                <span className="text-white bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.25 rounded text-[9px]">{progressPercentage}%</span>
              </div>
              <ProgressBar value={progressPercentage} color="from-indigo-500 via-purple-500 to-emerald-400" height="h-1" />
            </div>
          </div>

          {/* Right Arrow Button CTA */}
          <div className="flex-shrink-0">
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-850 text-zinc-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-500 transition-all duration-300 shadow-md">
              <ChevronRight size={18} strokeWidth={2.5} />
            </div>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
}
