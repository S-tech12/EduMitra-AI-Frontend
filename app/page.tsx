"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, BookOpen, BarChart3, Brain } from "lucide-react";

export default function Home() {
  const router = useRouter();

  // useEffect(() => {
  //   // Redirect after 3 seconds
  //   const timer = setTimeout(() => {
  //     router.push("/auth");
  //   }, 3000);

  //   return () => clearTimeout(timer);
  // }, [router]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white font-sans flex flex-col items-center justify-center">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/30 blur-[100px] z-0" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/20 blur-[120px] z-0" />

      <main className="relative z-10 max-w-6xl w-full px-6 py-12 flex flex-col items-center text-center">
        {/* Logo/Brand */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold">Welcome to the Future of Learning</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-purple-400"
        >
          EduMitra AI
        </motion.h1>

        {/* One Line Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-zinc-400 max-w-3xl mb-12"
        >
          Ace your GSEB exams with the ultimate AI companion. Generate smart timetables, take mock exams, track your progress, and master your weak topics.
        </motion.p>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl mb-12"
        >
          {/* Feature 1 */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-indigo-500/50 transition-colors group">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center mb-4 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Smart Timetable</h3>
            <p className="text-sm text-zinc-500">Automated, optimized study schedules tailored for GSEB preparation.</p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/50 transition-colors group">
            <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center mb-4 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Live Exams</h3>
            <p className="text-sm text-zinc-500">Real-time mock tests to simulate actual GSEB board exams.</p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-pink-500/50 transition-colors group">
            <div className="w-12 h-12 bg-pink-600/20 rounded-xl flex items-center justify-center mb-4 text-pink-400 group-hover:bg-pink-600 group-hover:text-white transition-colors">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Track Progress</h3>
            <p className="text-sm text-zinc-500">Detailed analytics to visualize your improvement over time.</p>
          </div>

          {/* Feature 4 */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-emerald-500/50 transition-colors group">
            <div className="w-12 h-12 bg-emerald-600/20 rounded-xl flex items-center justify-center mb-4 text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Weakness Analysis</h3>
            <p className="text-sm text-zinc-500">AI identifies your weak spots and helps you improve them.</p>
          </div>
        </motion.div>

        {/* Redirect Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex items-center gap-2 text-zinc-500 text-sm"
        >
          <span>Redirecting to Auth Page in 3 seconds</span>
          <div className="flex gap-1">
            <span className="animate-bounce" style={{ animationDelay: "0s" }}>.</span>
            <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>.</span>
            <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>.</span>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
