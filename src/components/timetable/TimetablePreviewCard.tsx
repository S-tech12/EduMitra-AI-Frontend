"use client";

import * as React from "react";
import { Card } from "../ui/Card";
import { Check, Clock, BookOpen, Coffee } from "lucide-react";

interface ScheduleItem {
  time: string;
  subject: string;
  topic: string;
  type: "study" | "break";
}

const MOCK_SCHEDULE: ScheduleItem[] = [
  { time: "06:00 AM - 07:30 AM", subject: "Mathematics", topic: "Algebra & Vectors", type: "study" },
  { time: "07:30 AM - 08:00 AM", subject: "Break", topic: "Breakfast", type: "break" },
  { time: "08:00 AM - 02:00 PM", subject: "School", topic: "Regular Classes", type: "study" },
  { time: "02:00 PM - 03:00 PM", subject: "Break", topic: "Rest & Lunch", type: "break" },
  { time: "03:00 PM - 05:00 PM", subject: "Science", topic: "Thermodynamics", type: "study" },
  { time: "05:00 PM - 05:30 PM", subject: "Break", topic: "Evening Walk", type: "break" },
  { time: "05:30 PM - 07:30 PM", subject: "English", topic: "Grammar & Composition", type: "study" },
];

export function TimetablePreviewCard() {
  return (
    <Card className="p-6 space-y-6" glow>
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-white">Your AI Generated Timetable</h3>
          <p className="text-sm text-zinc-500">Optimized for your exam schedule</p>
        </div>
        <div className="flex items-center gap-2 bg-green-500/10 text-green-500 px-3 py-1.5 rounded-full text-sm font-medium">
          <Check size={14} /> Optimized
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-zinc-500 border-b border-zinc-800">
              <th className="py-3 font-medium">TIME</th>
              <th className="py-3 font-medium">SUBJECT</th>
              <th className="py-3 font-medium">TOPIC / ACTIVITY</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {MOCK_SCHEDULE.map((item, index) => (
              <tr key={index} className={`text-sm ${item.type === "break" ? "text-zinc-500 bg-zinc-900/20" : "text-white"}`}>
                <td className="py-4 flex items-center gap-2">
                  <Clock size={14} className={item.type === "break" ? "text-zinc-600" : "text-indigo-400"} />
                  {item.time}
                </td>
                <td className="py-4 font-medium">
                  {item.type === "break" ? (
                    <span className="flex items-center gap-1">
                      <Coffee size={14} /> {item.subject}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <BookOpen size={14} className="text-indigo-400" /> {item.subject}
                    </span>
                  )}
                </td>
                <td className="py-4">{item.topic}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-xs text-zinc-400">
        <strong className="text-white">AI Note:</strong> We have allocated your most difficult topics (Algebra) to the morning slot when your focus is highest.
      </div>
    </Card>
  );
}
