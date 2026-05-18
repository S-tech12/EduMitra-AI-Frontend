"use client";

import * as React from "react";
import { Bell, Settings, Flame, Sparkles, Lock } from "lucide-react";
import { useAuth } from "@/src/context/AuthContext";
import { Avatar } from "../ui/Avatar";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export function TopNavbar() {
  const { user } = useAuth();
  const router = useRouter();

  const handleProfileClick = () => {
    router.push("/profile");
  };

  return (
    <div className="h-16 border-b border-zinc-800 bg-black/50 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-20">
      
      {/* 1. Custom premium text-based EduMitra AI Logo */}
      <motion.div 
        whileHover={{ scale: 1.01 }}
        className="flex items-center gap-2.5 select-none group cursor-pointer"
      >
        <div className="relative">
          {/* Glowing element behind icon */}
          <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 opacity-20 blur-sm group-hover:opacity-50 transition duration-300" />
          <div className="relative p-1.5 bg-zinc-900 border border-zinc-800/80 rounded-lg text-indigo-400 group-hover:text-indigo-300 transition duration-300">
            <Sparkles size={15} className="animate-pulse" />
          </div>
        </div>
        <div>
          <span className="text-sm font-black tracking-tight text-white group-hover:text-indigo-100 transition duration-300 leading-none">
            EduMitra <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">AI</span>
          </span>
          <span className="block text-[8px] font-extrabold text-zinc-500 uppercase tracking-widest leading-none mt-0.5">Smart Learn</span>
        </div>
      </motion.div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        
        {/* 2. Locked "14 Day Streak" Card (V2 Coming Soon) */}
        <motion.div
          whileHover={{ y: -1 }}
          className="relative flex items-center gap-2.5 bg-zinc-900/40 border border-zinc-800/80 px-3.5 py-1.5 rounded-full text-xs font-semibold select-none overflow-hidden"
        >
          {/* Glassmorphic blur overlay */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
          
          <Flame size={14} className="text-zinc-500 relative z-10 opacity-40" />
          <span className="text-zinc-400 relative z-10 line-through opacity-40">14 Day Streak</span>
          
          {/* Lock icon Coming Soon badge */}
          <div className="relative z-10 flex items-center gap-1 bg-zinc-800/90 text-indigo-400 border border-zinc-700/50 px-2 py-0.5 rounded-md text-[9px] font-black tracking-wide uppercase shadow-sm">
            <Lock size={8} />
            <span>Coming in V2</span>
          </div>
        </motion.div>

        {/* Icons */}
        <div className="flex items-center gap-4 text-zinc-400">
          <button className="hover:text-white transition-colors focus:outline-none">
            <Bell size={20} />
          </button>
          <button className="hover:text-white transition-colors focus:outline-none">
            <Settings size={20} />
          </button>
        </div>

        {/* 3. Clickable User Profile Avatar (Redirects to /profile) */}
        <motion.div 
          onClick={handleProfileClick}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors duration-200">
              {user?.fullName || user?.username || "User"}
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Avatar 
              name={user?.fullName || user?.username} 
              size="sm" 
              className="border border-zinc-800 group-hover:border-indigo-500 transition-colors duration-300 relative z-10"
            />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
