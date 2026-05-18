import { Calendar, BookOpen, BarChart3, Brain } from "lucide-react";

export const FEATURES = [
  {
    id: "timetable",
    title: "Smart Timetable",
    description: "Automated, optimized study schedules tailored for GSEB preparation.",
    icon: Calendar,
    color: "indigo"
  },
  {
    id: "exams",
    title: "Live Exams",
    description: "Real-time mock tests to simulate actual GSEB board exams.",
    icon: BookOpen,
    color: "purple"
  },
  {
    id: "progress",
    title: "Track Progress",
    description: "Detailed analytics to visualize your improvement over time.",
    icon: BarChart3,
    color: "pink"
  },
  {
    id: "analysis",
    title: "Weakness Analysis",
    description: "AI identifies your weak spots and helps you improve them.",
    icon: Brain,
    color: "emerald"
  }
];
