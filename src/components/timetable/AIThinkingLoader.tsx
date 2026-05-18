"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

const STEPS = [
  "Analyzing exam dates",
  "Calculating available study hours",
  "Optimizing study schedule",
  "Generating smart timetable"
];

export function AIThinkingLoader({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = React.useState(0);

  React.useEffect(() => {
    if (currentStep < STEPS.length) {
      const timer = setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 800); // Fast steps for demo
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentStep, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-6">
      <div className="relative w-16 h-16">
        <Loader2 className="w-16 h-16 text-indigo-500 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-white">AI</span>
        </div>
      </div>
      
      <div className="text-center">
        <h3 className="text-lg font-bold text-white mb-1">EduMitra AI is thinking...</h3>
        <p className="text-sm text-zinc-500">Crafting your perfect study plan</p>
      </div>

      <div className="w-full max-w-xs space-y-3">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <div key={step} className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                isCompleted ? "bg-green-500 text-white" : isCurrent ? "border-2 border-indigo-500" : "border-2 border-zinc-700"
              }`}>
                {isCompleted ? <Check size={12} /> : isCurrent ? <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" /> : null}
              </div>
              <span className={`text-sm transition-colors ${
                isCompleted ? "text-white" : isCurrent ? "text-indigo-400" : "text-zinc-600"
              }`}>
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
