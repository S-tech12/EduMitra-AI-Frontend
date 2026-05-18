"use client";

import * as React from "react";
import { Sidebar } from "@/src/components/dashboard/Sidebar";
import { TopNavbar } from "@/src/components/dashboard/TopNavbar";
import { DashboardCard } from "@/src/components/dashboard/DashboardCard";
import { ProgressCard } from "@/src/components/dashboard/ProgressCard";
import { ActivityCard } from "@/src/components/dashboard/ActivityCard";
import { DailyPlanCard } from "@/src/components/dashboard/DailyPlanCard";
import { FloatingAssistant } from "@/src/components/dashboard/FloatingAssistant";
import { FeatureAvailabilityWrapper } from "@/src/components/dashboard/FeatureAvailabilityWrapper";
import Link from "next/link";
import { 
  Sparkles, 
  BookOpen, 
  ClipboardList, 
  Play, 
  Video, 
  MessageSquare, 
  Brain
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/src/context/AuthContext";

const MOCK_ACTIVITIES = [
  {
    id: "1",
    title: "Newton's Laws of Motion",
    subtitle: "Physics • Watched 15 mins ago",
    time: "15m ago",
    icon: Video,
    iconBg: "bg-indigo-600",
  },
  {
    id: "2",
    title: "Cell Structure Quiz",
    subtitle: "Biology • Scored 92% • 2 hours ago",
    time: "2h ago",
    icon: ClipboardList,
    iconBg: "bg-green-600",
  },
  {
    id: "3",
    title: "Chat: Deriving Integration Formulas",
    subtitle: "Math • Yesterday",
    time: "Yesterday",
    icon: MessageSquare,
    iconBg: "bg-purple-600",
  },
];

const MOCK_SCHEDULE = [
  {
    id: "1",
    time: "Today, 4:00 PM",
    title: "Live Session: Advanced Trigonometry",
    isToday: true,
  },
  {
    id: "2",
    time: "Tomorrow, 10:00 AM",
    title: "Weekly Chemistry Mock Test",
    isToday: false,
  },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.fullName?.split(" ")[0] || user?.username || "Student";

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <TopNavbar />

        {/* Page Content */}
        <div className="flex-1 p-6 space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Welcome back, {firstName}!</h1>
            <p className="text-zinc-500 text-sm">Ready to ace your exams? You're on a great path.</p>
          </div>

          {/* Top Grid (Hero + Progress) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Hero Card */}
            <div className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900/50 via-zinc-900/50 to-zinc-900/30 border border-zinc-800 backdrop-blur-sm p-8 h-full flex flex-col justify-between group">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-600/10 to-transparent pointer-events-none" />
                
                <div>
                  <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full">
                    AI Tool
                  </span>
                  <h2 className="text-2xl font-bold text-white mt-4 mb-2 group-hover:text-indigo-400 transition-colors">
                    AI Timetable Generator
                  </h2>
                  <p className="text-zinc-400 text-sm max-w-md">
                    Optimize your study schedule automatically based on your learning pace and upcoming exams.
                  </p>
                </div>

                <div className="mt-6">
                  <Link href="/timetable/generate">
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors inline-flex items-center gap-2">
                      Generate Now <Sparkles size={16} />
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Course Progress Card */}
            <FeatureAvailabilityWrapper isLocked={true} featureName="Course Progress">
              <ProgressCard
                title="Course Progress"
                subtitle="Physics 101 - Kinematics"
                percentage={75}
                color="stroke-indigo-500"
              />
            </FeatureAvailabilityWrapper>
          </div>

          {/* Middle Grid (Tools) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureAvailabilityWrapper isLocked={true} featureName="Understand Topic">
              <DashboardCard
                title="Understand Topic"
                description="Stuck on a concept? Have EduMitra explain it to you simply."
                icon={Brain}
                gradient="from-purple-600 to-pink-600"
                badge="AI Help"
                actionText="Ask AI"
              />
            </FeatureAvailabilityWrapper>
            <FeatureAvailabilityWrapper isLocked={true} featureName="Take Mock Test">
              <DashboardCard
                title="Take Mock Test"
                description="Test your knowledge with an AI-generated personalized quiz."
                icon={ClipboardList}
                gradient="from-blue-600 to-indigo-600"
                actionText="Start Quiz"
              />
            </FeatureAvailabilityWrapper>
            <FeatureAvailabilityWrapper isLocked={true} featureName="Latest Result">
              <DashboardCard
                title="Latest Result"
                description="You scored 88% in Organic Chem Quiz. Great job!"
                icon={Sparkles}
                gradient="from-green-600 to-emerald-600"
                badge="+5% improvement"
                actionText="View Details"
              />
            </FeatureAvailabilityWrapper>
          </div>

          {/* Bottom Grid (Activity + Schedule) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ActivityCard activities={MOCK_ACTIVITIES} />
            <DailyPlanCard items={MOCK_SCHEDULE} />
          </div>
        </div>
      </div>

      {/* Floating Assistant */}
      <FloatingAssistant />
    </div>
  );
}
