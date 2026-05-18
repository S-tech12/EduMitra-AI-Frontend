"use client";

import * as React from "react";
import { Clock } from "lucide-react";

interface ExamTimePickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function ExamTimePicker({ value, onChange, placeholder = "Select Time" }: ExamTimePickerProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (inputRef.current && typeof inputRef.current.showPicker === "function") {
      inputRef.current.showPicker();
    } else {
      inputRef.current?.focus();
    }
  };

  return (
    <div className="relative cursor-pointer" onClick={handleClick}>
      {/* Custom UI Display */}
      <div className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white flex items-center gap-2 hover:border-zinc-700 transition-colors">
        <Clock size={14} className="text-indigo-400" />
        <span className={value ? "text-white" : "text-zinc-500"}>
          {value ? value : placeholder}
        </span>
      </div>

      {/* Hidden Native Input */}
      <input
        ref={inputRef}
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer pointer-events-none"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
