"use client";

import * as React from "react";
import { Mic } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingAssistant() {
  return (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-shadow z-50"
        >
          <div className="absolute inset-0 rounded-full bg-inherit animate-ping opacity-20" />
          <Mic size={24} />
        </motion.button>
  );
}
