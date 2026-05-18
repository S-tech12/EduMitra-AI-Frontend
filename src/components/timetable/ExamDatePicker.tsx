"use client";

import * as React from "react";
import { Calendar } from "lucide-react";

interface ExamDatePickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function ExamDatePicker({ value, onChange, placeholder = "Select Date" }: ExamDatePickerProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleClick = () => {
    // Modern browsers support showPicker() on input elements
    if (inputRef.current && typeof inputRef.current.showPicker === "function") {
      inputRef.current.showPicker();
    } else {
      // Fallback: focus the input which sometimes opens it on mobile
      inputRef.current?.focus();
    }
  };

  return (
    <div className="relative cursor-pointer" onClick={handleClick}>
      {/* Custom UI Display */}
      <div className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white flex items-center gap-2 hover:border-zinc-700 transition-colors">
        <Calendar size={14} className="text-indigo-400" />
        <span className={value ? "text-white" : "text-zinc-500"}>
          {value ? value : placeholder}
        </span>
      </div>

      {/* Hidden Native Input */}
      <input
        ref={inputRef}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer pointer-events-none"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
