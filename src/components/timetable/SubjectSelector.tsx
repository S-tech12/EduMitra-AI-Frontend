"use client";

import * as React from "react";
import { clsx } from "clsx";

interface SubjectSelectorProps {
  subjects: string[];
  selectedSubjects: string[];
  onChange: (selected: string[]) => void;
}

export function SubjectSelector({ subjects, selectedSubjects, onChange }: SubjectSelectorProps) {
  const toggleSubject = (subject: string) => {
    if (selectedSubjects.includes(subject)) {
      onChange(selectedSubjects.filter((s) => s !== subject));
    } else {
      onChange([...selectedSubjects, subject]);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {subjects.map((subject) => {
        const isSelected = selectedSubjects.includes(subject);
        return (
          <button
            key={subject}
            type="button"
            onClick={() => toggleSubject(subject)}
            className={clsx(
              "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
              isSelected
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                : "bg-zinc-900/50 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-white"
            )}
          >
            {subject}
          </button>
        );
      })}
    </div>
  );
}
