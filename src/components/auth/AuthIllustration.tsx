import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";

interface AuthIllustrationProps {
  mode: "login" | "signup";
  onToggle: () => void;
}

const AuthIllustration = ({ mode, onToggle }: AuthIllustrationProps) => {
  const isLogin = mode === "login";

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center p-8 text-white overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      {/* Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-pink-500/20 rounded-full blur-2xl animate-pulse delay-700" />
      </div>

      <div className="relative z-10 text-center max-w-sm">
        <motion.h2
          key={isLogin ? "hello" : "welcome"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          {isLogin ? "Hello, Friend!" : "Welcome Back!"}
        </motion.h2>

        <motion.p
          key={isLogin ? "reg-text" : "log-text"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-indigo-100 mb-8 text-sm md:text-base"
        >
          {isLogin
            ? "Enter your personal details and start your journey with us"
            : "To keep connected with us please login with your personal info"}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <button
            onClick={onToggle}
            className="relative p-[2px] rounded-xl overflow-hidden group focus:outline-none"
          >
            {/* Rotating gradient */}
            <div className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#a855f7_0%,#ec4899_33%,#3b82f6_66%,#a855f7_100%)]" />
            
            {/* Inner content */}
            <div className="relative px-8 py-3 rounded-xl bg-zinc-900/90 text-white font-medium text-sm flex items-center justify-center backdrop-blur-sm group-hover:bg-zinc-900/80 transition-colors uppercase">
              {isLogin ? "SIGN UP" : "SIGN IN"}
            </div>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export { AuthIllustration };
