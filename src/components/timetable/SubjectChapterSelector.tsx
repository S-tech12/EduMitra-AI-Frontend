"use client";

import * as React from "react";
import { ChapterCheckboxCard } from "./ChapterCheckboxCard";
import { motion } from "framer-motion";

interface SubjectChapterSelectorProps {
  chapters: string[];
  selectedChapters: string[];
  onChange: (selected: string[]) => void;
}

export function SubjectChapterSelector({ chapters, selectedChapters, onChange }: SubjectChapterSelectorProps) {
  const toggleChapter = (chapter: string) => {
    if (selectedChapters.includes(chapter)) {
      onChange(selectedChapters.filter((c) => c !== chapter));
    } else {
      onChange([...selectedChapters, chapter]);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {chapters.map((chapter) => (
        <ChapterCheckboxCard
          key={chapter}
          label={chapter}
          isSelected={selectedChapters.includes(chapter)}
          onToggle={() => toggleChapter(chapter)}
        />
      ))}
    </div>
  );
}
