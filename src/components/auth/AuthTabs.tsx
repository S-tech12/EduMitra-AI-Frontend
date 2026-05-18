import * as React from "react";
import { motion } from "framer-motion";
import { clsx } from "clsx";

interface AuthTabsProps {
  activeTab: "login" | "signup";
  onChange: (tab: "login" | "signup") => void;
}

const AuthTabs = ({ activeTab, onChange }: AuthTabsProps) => {
  return (
    <div className="flex p-1 bg-zinc-900/80 backdrop-blur-sm rounded-xl border border-zinc-800 w-full max-w-sm mx-auto mb-6">
      <button
        onClick={() => onChange("login")}
        className={clsx(
          "relative flex-1 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none",
          activeTab === "login" ? "text-white" : "text-zinc-500 hover:text-zinc-300"
        )}
      >
        {activeTab === "login" && (
          <motion.div
            layoutId="active-tab"
            className="absolute inset-0 bg-indigo-600 rounded-lg -z-10"
            transition={{ type: "spring", duration: 0.5 }}
          />
        )}
        Login
      </button>
      <button
        onClick={() => onChange("signup")}
        className={clsx(
          "relative flex-1 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none",
          activeTab === "signup" ? "text-white" : "text-zinc-500 hover:text-zinc-300"
        )}
      >
        {activeTab === "signup" && (
          <motion.div
            layoutId="active-tab"
            className="absolute inset-0 bg-indigo-600 rounded-lg -z-10"
            transition={{ type: "spring", duration: 0.5 }}
          />
        )}
        Sign Up
      </button>
    </div>
  );
};

export { AuthTabs };
