"use client";

import * as React from "react";
import { Sidebar } from "@/src/components/dashboard/Sidebar";
import { Card } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { Loader } from "@/src/components/ui/Loader";
import { ProgressBar } from "@/src/components/ui/ProgressBar";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { TimetableProgressCard } from "@/src/components/timetable/TimetableProgressCard";
import { DownloadPDFButton } from "@/src/components/timetable/DownloadPDFButton";
import timetableService, { TimetableResponse, TimetableDay, TimetableTask } from "@/src/services/timetable.service";
import { 
  Bell, 
  Settings, 
  Calendar, 
  Clock, 
  Check, 
  Sparkles,
  BookOpen,
  Award,
  AlertCircle,
  TrendingUp,
  RefreshCw,
  Flame,
  CheckCircle2,
  Lock,
  Edit,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

// Helper: Generates realistic board exam topics based on chapter name for the "Today's Task Card"
const getTopicsForChapter = (chapter: string) => {
  const topics: Record<string, string[]> = {
    Algebra: ["Quadratic equations & roots", "Arithmetic & Geometric Progressions", "GSEB board question practice"],
    Calculus: ["Limits, Continuity & Theorems", "Chain rule & Higher-order derivatives", "Application of derivatives in physics"],
    Vectors: ["Scalar and vector triple products", "Direction cosines & 3D lines", "GSEB textbook exercise solving"],
    Trigonometry: ["General solution equations", "Properties of inverse trigonometric functions", "Formula recall & derivations"],
    Probability: ["Independent events & conditional probability", "Bayes' Theorem formulations", "Probability distribution problems"],
    Geometry: ["Straight lines and circle standard equations", "Tangents and Normals equations", "Conic sections analysis"],
    Physics: ["Thermodynamics first & second laws", "Quantum Physics formula derivations", "Board paper numerical solving"]
  };
  
  const matchedKey = Object.keys(topics).find(key => chapter.toLowerCase().includes(key.toLowerCase()));
  return matchedKey ? topics[matchedKey] : [
    `Core principles of ${chapter}`,
    "Textbook textbook examples & exercises",
    "Self-assessment and revision notes"
  ];
};

export default function TimetableProgressPage({ params }: { params: any }) {
  const [resolvedParams, setResolvedParams] = React.useState<any>(null);

  React.useEffect(() => {
    if (params) {
      Promise.resolve(params).then((resolved) => {
        setResolvedParams(resolved);
      });
    }
  }, [params]);

  const id = resolvedParams?.id;

  const [timetable, setTimetable] = React.useState<TimetableResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  // Load timetable by ID on mount
  React.useEffect(() => {
    async function fetchTimetable() {
      if (!id) return;
      try {
        const data = await timetableService.getById(id);
        setTimetable(data);
      } catch (error: any) {
        console.error("Failed to load timetable", error);
        toast.error("Failed to load study timetable. It may have expired or been deleted.");
      } finally {
        setIsLoading(false);
      }
    }
    fetchTimetable();
  }, [id]);

  // Check box toggle logic
  const handleToggleTask = async (dateStr: string, subject: string, chapter: string) => {
    if (!id) return;

    // 1. Optimistic UI update for immediate response feeling
    setTimetable(prev => {
      if (!prev) return null;
      const updatedDays = prev.generatedTimetable.map(day => {
        if (day.date === dateStr) {
          return {
            ...day,
            tasks: day.tasks.map(t => {
              if (t.subject === subject && t.chapter === chapter) {
                return { ...t, completed: !t.completed };
              }
              return t;
            })
          };
        }
        return day;
      });
      return { ...prev, generatedTimetable: updatedDays };
    });

    // 2. Fire backend patch
    try {
      await timetableService.toggleTaskById(id, dateStr, subject, chapter);
    } catch (error) {
      toast.error("Failed to save progress. Reverting...");
      // Refetch from database to revert state
      const reverted = await timetableService.getById(id);
      setTimetable(reverted);
    }
  };

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring" as const, stiffness: 100, damping: 15 } 
    }
  };

  // 1. Loading Skeleton Screen
  if (isLoading) {
    return (
      <div className="bg-black min-h-screen text-white flex">
        <Sidebar />
        <div className="ml-64 flex-1 flex flex-col min-h-screen">
          <div className="h-16 border-b border-zinc-800 bg-black/50 backdrop-blur-sm flex items-center justify-between px-6">
            <div className="h-4 w-24 bg-zinc-800 animate-pulse rounded" />
            <div className="h-8 w-8 bg-zinc-800 animate-pulse rounded-full" />
          </div>
          <div className="flex-1 p-6 space-y-6">
            <div className="space-y-2">
              <div className="h-4 w-32 bg-zinc-800 animate-pulse rounded" />
              <div className="h-8 w-64 bg-zinc-800 animate-pulse rounded" />
              <div className="h-4 w-96 bg-zinc-800 animate-pulse rounded" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-8 h-64 flex items-center justify-center">
                  <Loader size="lg" />
                </Card>
              </div>
              <div className="space-y-6">
                <Card className="p-8 h-48 bg-zinc-900/20" />
                <Card className="p-8 h-48 bg-zinc-900/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Empty/Not found State Screen
  if (!timetable || timetable.generatedTimetable.length === 0) {
    return (
      <div className="bg-black min-h-screen text-white flex">
        <Sidebar />
        <div className="ml-64 flex-1 flex flex-col min-h-screen">
          {/* Header */}
          <div className="h-16 border-b border-zinc-800 bg-black/50 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-20">
            <div className="text-sm text-zinc-500">EduMitra AI</div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
              EM
            </div>
          </div>

          {/* Empty Content Page */}
          <div className="flex-1 p-6 flex flex-col items-center justify-center max-w-4xl mx-auto text-center space-y-8">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 blur-xl opacity-30 animate-pulse" />
              <div className="relative w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-indigo-500">
                <Sparkles size={40} className="animate-pulse" />
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                Timetable Not Found
              </h1>
              <p className="text-zinc-500 text-sm max-w-lg mx-auto">
                This study plan might have expired automatically or was removed. Head back to your active list to view other schedules or generate a new path.
              </p>
            </div>

            <Link href="/timetable">
              <Button size="lg" className="px-8 hover:scale-[1.02] transition-transform">
                <ArrowLeft size={16} className="mr-2" /> Back to Timetables
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Timetable Dashboard Calculations
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().split("T")[0];

  // Find Today's Day entry in timetable
  let todayDayIndex = timetable.generatedTimetable.findIndex(day => day.date === todayStr);
  
  // Fallback: If no day matches today's date exactly, use the first day containing incomplete tasks, or index 0
  if (todayDayIndex === -1 && timetable.generatedTimetable.length > 0) {
    todayDayIndex = timetable.generatedTimetable.findIndex(
      day => day.tasks.some(t => !t.completed && t.type !== 'Exam')
    );
    if (todayDayIndex === -1) todayDayIndex = 0;
  }

  const todayDay = timetable.generatedTimetable[todayDayIndex];
  const todayTasks = todayDay ? todayDay.tasks : [];

  // Upcoming Days (All days following todayDayIndex)
  const upcomingDays = todayDayIndex !== -1 
    ? timetable.generatedTimetable.slice(todayDayIndex + 1)
    : timetable.generatedTimetable;

  // Identify next upcoming exam countdown
  let nextExamSubject = "Exams";
  let nextExamDateStr = "";
  let daysUntilNextExam = 0;
  
  if (timetable.subjects && timetable.subjects.length > 0) {
    const upcomingExams = timetable.subjects
      .map(sub => ({
        ...sub,
        parsedDate: new Date(sub.date)
      }))
      .filter(sub => {
        sub.parsedDate.setHours(0, 0, 0, 0);
        return sub.parsedDate.getTime() >= today.getTime();
      })
      .sort((a, b) => a.parsedDate.getTime() - b.parsedDate.getTime());

    if (upcomingExams.length > 0) {
      nextExamSubject = upcomingExams[0].subject;
      nextExamDateStr = upcomingExams[0].date;
      const diff = upcomingExams[0].parsedDate.getTime() - today.getTime();
      daysUntilNextExam = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    } else {
      const sortedExams = [...timetable.subjects].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      nextExamSubject = "All Completed";
      nextExamDateStr = sortedExams[0].date;
    }
  }

  // Calculate Progress Percentages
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
  
  // Calculate Today's completion status
  const todayIncompleteTasks = todayTasks.filter(t => !t.completed && t.type !== 'Exam').length;
  const isTodayComplete = todayTasks.length > 0 && todayIncompleteTasks === 0;

  return (
    <div className="bg-black min-h-screen text-white flex overflow-x-hidden font-sans">
      {/* Print Styles for PDF exports */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
            background: transparent !important;
            color: black !important;
          }
          #printable-timetable-area, #printable-timetable-area * {
            visibility: visible;
          }
          #printable-timetable-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 20px;
          }
          .no-print {
            display: none !important;
          }
          .task-card {
            border: 1px solid #ccc !important;
            page-break-inside: avoid;
            margin-bottom: 10px;
            color: black !important;
            background: white !important;
          }
          .text-white {
            color: black !important;
          }
          .text-zinc-400, .text-zinc-500 {
            color: #555 !important;
          }
        }
      `}</style>

      {/* Sidebar */}
      <div className="no-print hidden md:block">
        <Sidebar />
      </div>

      {/* Main Container */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        
        {/* Header Section */}
        <div className="h-16 border-b border-zinc-800 bg-black/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-20 no-print">
          <Link href="/timetable" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-semibold">
            <ArrowLeft size={16} />
            <span>Back to active plans</span>
          </Link>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3 text-zinc-400">
              <button className="p-1.5 hover:text-white rounded-lg hover:bg-zinc-900/60 transition-all duration-200">
                <Bell size={18} />
              </button>
              <button className="p-1.5 hover:text-white rounded-lg hover:bg-zinc-900/60 transition-all duration-200">
                <Settings size={18} />
              </button>
            </div>
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-extrabold text-xs shadow-md shadow-indigo-500/20">
              EM
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <motion.div 
          className="flex-1 p-6 space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Action Title Area */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print border-b border-zinc-900 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                <Sparkles size={11} className="animate-pulse" /> Timetable Progress Tracking
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">{timetable.timetableName}</h1>
              <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
                Smart dynamic study scheduler page. Track your active study hours, complete board tasks, and space out your revision cycles efficiently.
              </p>
            </div>
            <div className="flex gap-2.5 items-center">
              <DownloadPDFButton timetableName={timetable.timetableName} />
            </div>
          </div>

          {/* 2. Progress Overview Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 no-print">
            <motion.div variants={cardVariants}>
              <TimetableProgressCard
                title="Syllabus Covered"
                value={`${progressPercentage}%`}
                subtitle={`${completedTasks} of ${totalTasks} modules complete`}
                icon={TrendingUp}
                color="indigo"
                progress={progressPercentage}
              />
            </motion.div>

            <motion.div variants={cardVariants}>
              <TimetableProgressCard
                title="Today's Schedule"
                value={
                  todayTasks.length === 0 
                    ? "Rest Day 🧘" 
                    : isTodayComplete 
                      ? "All Completed! 🎉" 
                      : `${todayIncompleteTasks} Pending`
                }
                subtitle={
                  todayTasks.length === 0 
                    ? "No study modules required today. Rest well!"
                    : isTodayComplete
                      ? "Fantastic effort! You've achieved today's targets."
                      : `Complete your ${todayIncompleteTasks} tasks to keep your study streak!`
                }
                icon={isTodayComplete || todayTasks.length === 0 ? CheckCircle2 : Flame}
                color={isTodayComplete || todayTasks.length === 0 ? "emerald" : "purple"}
              />
            </motion.div>

            <motion.div variants={cardVariants}>
              <TimetableProgressCard
                title="Upcoming Board Exam"
                value={daysUntilNextExam === 0 ? "TODAY! 📝" : `${daysUntilNextExam} Days Left`}
                subtitle={
                  nextExamDateStr 
                    ? `${nextExamSubject} on ${new Date(nextExamDateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                    : "All GSEB board papers covered!"
                }
                icon={Calendar}
                color="amber"
              />
            </motion.div>
          </div>

          {/* MAIN GRID - Two Columns: Left = Today's Focus Card, Right = Upcoming timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start" id="printable-timetable-area">
            
            {/* Today's Task Section (60%) */}
            <div className="lg:col-span-3 space-y-6">
              <SectionHeader 
                title="Today's Target Schedule"
                subtitle={todayDay ? `${new Date(todayDay.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}` : "Daily Focus Blocks"}
                badge="Today's Focus"
              />

              <div className="space-y-5">
                {todayTasks.length === 0 ? (
                  <Card className="p-8 text-center bg-zinc-950/20 border-zinc-800/50" glow>
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center mx-auto mb-3">
                      <Calendar size={22} />
                    </div>
                    <h3 className="font-bold text-sm text-white mb-1">Rest & Restore Block</h3>
                    <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed">
                      You have no formal study hours allocated for today. Take this time to sleep well, stretch, and reset your brain!
                    </p>
                  </Card>
                ) : (
                  todayTasks.map((task: TimetableTask, idx: number) => {
                    const isLearning = task.type === 'Learning';
                    const isRevision = task.type === 'Revision';
                    const isExam = task.type === 'Exam';
                    const chapterTopics = getTopicsForChapter(task.chapter);

                    return (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        {/* Large Highlighted Today Task Card */}
                        <Card 
                          className={`p-6 border transition-all duration-300 relative overflow-hidden ${
                            task.completed 
                              ? "border-emerald-500/30 bg-gradient-to-br from-zinc-950/80 to-emerald-950/5 opacity-80" 
                              : isExam
                                ? "border-amber-500/40 bg-gradient-to-br from-zinc-950/90 to-amber-950/20"
                                : "border-indigo-500/30 bg-gradient-to-br from-zinc-900/40 to-indigo-950/10"
                          }`}
                          glow={!task.completed}
                        >
                          {!task.completed && (
                            <div className="absolute -right-16 -top-16 w-32 h-32 rounded-full bg-indigo-500/5 blur-2xl pointer-events-none" />
                          )}

                          {/* Subject Badge Row */}
                          <div className="flex justify-between items-start mb-4">
                            <div className="space-y-1">
                              <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider ${
                                isExam
                                  ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                                  : isRevision
                                    ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                                    : "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30"
                              }`}>
                                {task.type} Focus Block
                              </span>
                              <h3 className="text-xl font-black text-white">{task.subject}</h3>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-bold bg-zinc-900/60 border border-zinc-800 px-3 py-1 rounded-xl">
                              <Clock size={12} className="text-indigo-400" />
                              <span>{task.time}</span>
                            </div>
                          </div>

                          {/* Chapter Info */}
                          <div className="space-y-1 border-t border-zinc-850 pt-4 mb-4">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Target Syllabus Chapter</span>
                            <h4 className="text-sm font-bold text-white leading-snug">{task.chapter}</h4>
                          </div>

                          {/* Topics list */}
                          <div className="space-y-2 mb-6 bg-zinc-950/40 border border-zinc-900/80 rounded-xl p-3.5">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Recommended Study Topics</span>
                            <ul className="space-y-1.5">
                              {chapterTopics.map((topic, tIdx) => (
                                <li key={tIdx} className="flex gap-2 items-start text-xs font-semibold text-zinc-400">
                                  <span className="text-indigo-400 text-sm leading-none mt-0.5">•</span>
                                  <span>{topic}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Completion toggler */}
                          <div className="flex items-center justify-between gap-4 border-t border-zinc-850 pt-4">
                            <span className="text-xs text-zinc-500 font-medium">
                              {task.completed ? "Achieved! Outstanding job." : "Finish today's board topic:"}
                            </span>
                            {!isExam ? (
                              <button
                                onClick={() => handleToggleTask(todayDay.date, task.subject, task.chapter)}
                                className={`px-4 py-2 text-xs font-black rounded-xl border flex items-center gap-2 cursor-pointer transition-all duration-300 no-print ${
                                  task.completed 
                                    ? "bg-emerald-600/10 border-emerald-500/30 text-emerald-400 shadow-md shadow-emerald-500/5 hover:bg-emerald-600/20" 
                                    : "bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/25 hover:scale-[1.02] active:scale-[0.98]"
                                }`}
                              >
                                {task.completed ? (
                                  <>
                                    <Check size={14} strokeWidth={3} />
                                    <span>Task Completed</span>
                                  </>
                                ) : (
                                  <>
                                    <Sparkles size={13} />
                                    <span>Mark as Completed</span>
                                  </>
                                )}
                              </button>
                            ) : (
                              <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
                                <AlertCircle size={14} /> Readonly Exam
                              </span>
                            )}
                          </div>
                        </Card>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Upcoming Days Timeline (40%) */}
            <div className="lg:col-span-2 space-y-6">
              <SectionHeader 
                title="Upcoming Schedule"
                subtitle="Faded future sessions to prevent study overload"
                badge="Upcoming Days"
                className="opacity-70"
              />

              {/* Timeline container */}
              <div className="relative border-l border-zinc-800 pl-4 ml-2 space-y-6">
                {upcomingDays.length === 0 ? (
                  <p className="text-xs text-zinc-600 italic py-2">No future study schedule remaining.</p>
                ) : (
                  upcomingDays.map((day: TimetableDay, dIdx: number) => {
                    const isExamDay = day.tasks.some(t => t.type === 'Exam');
                    const hasTasks = day.tasks.length > 0;

                    return (
                      <motion.div
                        key={day.date}
                        className="relative"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: Math.min(0.5, dIdx * 0.08) }}
                      >
                        <div className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full border-2 ${
                          isExamDay 
                            ? "bg-amber-500 border-black" 
                            : "bg-zinc-800 border-zinc-700"
                        }`} />

                        <Card 
                          className={`p-4 border transition-all duration-300 pointer-events-none opacity-50 blur-[0.3px] hover:opacity-85 hover:blur-none ${
                            isExamDay 
                              ? "border-amber-500/20 bg-zinc-950/40" 
                              : "border-zinc-800 bg-zinc-900/10"
                          }`}
                        >
                          <div className="flex justify-between items-baseline mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-white">
                                {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </span>
                              <span className="text-[10px] font-semibold text-zinc-500">
                                ({day.day})
                              </span>
                            </div>
                            {isExamDay && (
                              <span className="text-[9px] font-black text-amber-500 uppercase tracking-wider flex items-center gap-0.5">
                                <Lock size={9} /> Exam Day
                              </span>
                            )}
                          </div>

                          {/* Task List */}
                          <div className="space-y-2">
                            {!hasTasks ? (
                              <p className="text-[10px] text-zinc-600 italic">No tasks scheduled.</p>
                            ) : (
                              day.tasks.map((task: TimetableTask, tIdx: number) => {
                                const isRevision = task.type === 'Revision';
                                return (
                                  <div 
                                    key={tIdx} 
                                    className="flex justify-between items-center text-[11px] bg-zinc-950/20 border border-zinc-900/80 rounded-lg p-2"
                                  >
                                    <div className="min-w-0 flex-1 pr-2">
                                      <div className="flex items-center gap-1.5">
                                        <p className="font-bold text-zinc-300 truncate">{task.subject}</p>
                                        {isRevision && (
                                          <span className="text-[8px] font-bold px-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                            R
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-zinc-500 text-[10px] truncate mt-0.5">{task.chapter}</p>
                                    </div>
                                    <div className="text-[10px] text-zinc-500 font-semibold shrink-0">
                                      {task.time}
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        </Card>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
            
          </div>

          {/* AI Tips & Focus Suggestions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 no-print border-t border-zinc-900 pt-6">
            {timetable.tips && timetable.tips.length > 0 && (
              <Card className="p-5 border-zinc-800/40 bg-zinc-900/15" glow>
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <Sparkles size={16} />
                  </div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Custom AI Study Tips</h3>
                </div>
                <div className="space-y-2.5">
                  {timetable.tips.slice(0, 3).map((tip, idx) => (
                    <div key={idx} className="flex gap-2 items-start text-xs font-medium">
                      <span className="text-indigo-400 font-black mt-0.5">•</span>
                      <p className="text-zinc-400 leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {timetable.suggestions && timetable.suggestions.length > 0 && (
              <Card className="p-5 border-zinc-800/40 bg-zinc-900/15" glow>
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <BookOpen size={16} />
                  </div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Focus Techniques</h3>
                </div>
                <div className="space-y-2.5">
                  {timetable.suggestions.slice(0, 3).map((suggestion, idx) => (
                    <div key={idx} className="flex gap-2 items-start text-xs font-medium">
                      <span className="text-emerald-400 font-black mt-0.5">•</span>
                      <p className="text-zinc-400 leading-relaxed">{suggestion}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

        </motion.div>
      </div>
    </div>
  );
}
