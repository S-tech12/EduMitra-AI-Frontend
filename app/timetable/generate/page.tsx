"use client";

import * as React from "react";
import { Sidebar } from "@/src/components/dashboard/Sidebar";
import { TimetableForm } from "@/src/components/timetable/TimetableForm";
import { AIPlannerInfo } from "@/src/components/timetable/AIPlannerInfo";
import { Bell, Settings, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Toaster } from "react-hot-toast";

export default function TimetableGeneratePage() {
  const router = useRouter();

  return (
    <div className="bg-black min-h-screen text-white">
      <Toaster position="top-right" />
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 flex flex-col min-h-screen">
        {/* Header */}
        <div className="h-16 border-b border-zinc-800 bg-black/50 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-20">
          <Link href="/dashboard" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Dashboard</span>
          </Link>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-zinc-400">
              <button className="hover:text-white transition-colors">
                <Bell size={20} />
              </button>
              <button className="hover:text-white transition-colors">
                <Settings size={20} />
              </button>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
              AR
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 p-6 space-y-6">
          {/* Title Area */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">AI Timetable Generator</h1>
            <p className="text-zinc-500 text-sm">
              Let EduMitra craft a personalized study plan optimized for your learning style and upcoming exams.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Left Column - Form */}
            <div className="lg:col-span-2">
              <TimetableForm onGenerateComplete={() => router.push("/timetable?generated=true")} />
            </div>

            {/* Right Column - Info */}
            <div className="lg:col-span-1">
              <AIPlannerInfo />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
