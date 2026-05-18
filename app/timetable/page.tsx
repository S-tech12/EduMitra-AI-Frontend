"use client";

import * as React from "react";
import { Sidebar } from "@/src/components/dashboard/Sidebar";
import { TopNavbar } from "@/src/components/dashboard/TopNavbar";
import { Card } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { Loader } from "@/src/components/ui/Loader";
import { TimetableHeader } from "@/src/components/timetable/TimetableHeader";
import { TimetableCard } from "@/src/components/timetable/TimetableCard";
import timetableService, { TimetableResponse } from "@/src/services/timetable.service";
import {
  Sparkles,
  AlertCircle,
  Calendar,
  Clock,
  RefreshCw,
  ArrowLeft,
  Bell,
  Settings,
  Grid
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

export default function TimetableListPage() {
  const [timetables, setTimetables] = React.useState<TimetableResponse[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [showWarningModal, setShowWarningModal] = React.useState(false);

  // 1. Fetch active timetables on mount
  React.useEffect(() => {
    async function fetchTimetables() {
      try {
        const data = await timetableService.getAll();
        // Frontend filtering to guarantee no expired timetables appear
        const now = new Date();
        const active = data.filter(t => new Date(t.expiresAt) >= now);
        setTimetables(active);
      } catch (error: any) {
        console.error("Failed to load timetables", error);
        toast.error("Failed to load active study plans. Please refresh.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchTimetables();
  }, []);

  // 2. Check for "generated=true" query parameter to display the professional warning notice modal
  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("generated") === "true") {
      setShowWarningModal(true);
      // Clean query parameter from address bar
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
    }
  }, []);

  // Container variants for staggered card animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 260, damping: 20 }
    }
  };

  return (
    <div className="bg-black min-h-screen text-white flex overflow-x-hidden font-sans relative">
      {/* Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Main Container */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <TopNavbar />

        {/* Dashboard List Panel */}
        <div className="flex-1 p-6 space-y-8">
          <TimetableHeader
            title="My AI Study Plans"
            subtitle="Manage your generated active calendars, track daily chapter completion, and export professional PDF timetables for your exams."
            badge="Active Schedules"
          />

          {isLoading ? (
            // 3. Smooth Skeleton loading state
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <Card key={n} className="p-6 h-48 bg-zinc-950/20 animate-pulse border-zinc-850 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="h-3 w-16 bg-zinc-800 rounded" />
                    <div className="h-5 w-48 bg-zinc-800 rounded" />
                    <div className="h-3 w-32 bg-zinc-800 rounded" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-full bg-zinc-800 rounded" />
                    <div className="h-3 w-20 bg-zinc-850 rounded" />
                  </div>
                </Card>
              ))}
            </div>
          ) : timetables.length === 0 ? (
            // 4. Elegant Empty State UI
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 max-w-lg mx-auto py-12 text-center flex flex-col items-center justify-center space-y-6"
            >
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-indigo-500/10 blur-xl opacity-40 animate-pulse" />
                <div className="relative w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-indigo-500 shadow-md">
                  <Grid size={28} />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">Generate your first AI timetable</h3>
                <p className="text-zinc-500 text-xs leading-relaxed max-w-sm mx-auto">
                  No active timetables found. Fill in your exam details, standard class, and daily preparation timing to build a custom scheduler.
                </p>
              </div>

              <Link href="/timetable/generate">
                <Button size="sm" className="px-6 py-2 shadow-lg shadow-indigo-600/15">
                  <Sparkles size={14} className="mr-1.5" /> AI Generate Timetable
                </Button>
              </Link>
            </motion.div>
          ) : (
            // 5. Grid of active timetable plans
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {timetables.map((t) => (
                <motion.div key={t._id} variants={cardVariants}>
                  <TimetableCard timetable={t} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* 6. Professional Notification / Warning Modal */}
      <AnimatePresence>
        {showWarningModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-md overflow-hidden bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl relative"
            >
              {/* Purple top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-500" />

              <div className="space-y-5">
                <div className="flex items-center gap-3 text-amber-400">
                  <div className="p-2 rounded-lg bg-amber-500/10">
                    <AlertCircle size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white">Auto-Cleanup & PDF Notice</h3>
                    <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">EduMitra AI Planner</p>
                  </div>
                </div>

                <div className="space-y-3 text-xs leading-relaxed text-zinc-300 font-medium bg-zinc-900/30 border border-zinc-900 p-4 rounded-xl">
                  <p>
                    "After your exam dates are completed, this timetable will no longer be available inside the application.
                  </p>
                  <p className="text-indigo-400 font-bold flex items-center gap-1">
                    <Sparkles size={12} className="animate-pulse" /> Please download your timetable as PDF if you want future access."
                  </p>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <Button
                    onClick={() => setShowWarningModal(false)}
                    className="w-full py-2 text-xs font-black shadow-lg shadow-indigo-600/15"
                  >
                    I Understand
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
