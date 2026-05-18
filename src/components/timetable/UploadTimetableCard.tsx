"use client";

import * as React from "react";
import { Image as ImageIcon, Upload } from "lucide-react";

export function UploadTimetableCard() {
  return (
    <div className="p-6 rounded-xl bg-zinc-900/30 border border-zinc-800 border-dashed hover:border-zinc-700 transition-colors cursor-pointer group">
      <div className="flex flex-col items-center justify-center text-center gap-3">
        <div className="p-3 rounded-full bg-zinc-800 text-zinc-500 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-colors">
          <Upload size={24} />
        </div>
        <div>
          <p className="text-sm font-medium text-white">Upload Current Timetable</p>
          <p className="text-xs text-zinc-500 mt-1">
            Have an existing schedule? Upload an image and our AI will optimize around it.
          </p>
        </div>
        <button className="mt-2 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
          <ImageIcon size={14} /> Choose Image
        </button>
      </div>
    </div>
  );
}
