"use client";

import * as React from "react";
import { Lock, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

interface FeatureAvailabilityWrapperProps {
  children: React.ReactNode;
  isLocked: boolean;
  featureName?: string;
}

export function FeatureAvailabilityWrapper({ children, isLocked, featureName }: FeatureAvailabilityWrapperProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (isLocked) {
      e.preventDefault();
      e.stopPropagation();
      
      toast.custom((t) => (
        <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-zinc-900 border border-zinc-800 shadow-lg rounded-xl pointer-events-auto flex ring-1 ring-black ring-opacity-5 backdrop-blur-sm`}>
          <div className="flex-1 w-0 p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <Lock className="h-10 w-10 text-yellow-500" />
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-white">Feature Locked</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {featureName ? `"${featureName}"` : "This feature"} will be available in Version 2.
                </p>
              </div>
            </div>
          </div>
          <div className="flex border-l border-zinc-800">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="w-full border border-transparent rounded-none rounded-r-xl p-4 flex items-center justify-center text-sm font-medium text-indigo-400 hover:text-indigo-300 focus:outline-none"
            >
              Close
            </button>
          </div>
        </div>
      ), { duration: 3000 });
    }
  };

  return (
    <div className="relative group h-full" onClick={handleClick}>
      {/* Original Content */}
      <div className={isLocked ? "blur-[2px] opacity-60 pointer-events-none" : "h-full"}>
        {children}
      </div>

      {/* Lock Overlay */}
      {isLocked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 rounded-2xl border border-zinc-800/50 backdrop-blur-[3px] transition-all duration-300 group-hover:bg-black/50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-3"
          >
            {/* Lock Icon with Glow */}
            <div className="relative">
              <div className="absolute inset-0 blur-lg bg-indigo-500/30 rounded-full" />
              <div className="relative w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center border border-zinc-700">
                <Lock size={20} className="text-zinc-400" />
              </div>
            </div>

            {/* Badge */}
            <div className="bg-indigo-600/20 text-indigo-400 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1 border border-indigo-500/20">
              <Sparkles size={12} /> Version 2
            </div>

            <p className="text-xs text-zinc-500 font-medium">Coming Soon</p>
          </motion.div>

          {/* Shimmer Effect */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
            <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 animate-[shimmer_2s_infinite] top-0" style={{ animationDuration: '3s' }} />
          </div>
        </div>
      )}
    </div>
  );
}
