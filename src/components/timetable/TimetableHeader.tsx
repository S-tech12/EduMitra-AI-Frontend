import * as React from "react";
import { Sparkles, Plus } from "lucide-react";
import { Button } from "../ui/Button";
import Link from "next/link";

interface TimetableHeaderProps {
  title: string;
  subtitle: string;
  badge?: string;
  showCreateButton?: boolean;
}

export function TimetableHeader({ 
  title, 
  subtitle, 
  badge = "Active AI Study Plans", 
  showCreateButton = true 
}: TimetableHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print border-b border-zinc-900 pb-4">
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
          <Sparkles size={11} className="animate-pulse" /> {badge}
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">{title}</h1>
        <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">{subtitle}</p>
      </div>
      {showCreateButton && (
        <Link href="/timetable/generate">
          <Button size="sm" className="text-xs font-semibold py-2 shadow-lg shadow-indigo-600/10 hover:scale-[1.02] active:scale-[0.98] transition-all">
            <Plus size={14} className="mr-1.5" /> Generate Timetable
          </Button>
        </Link>
      )}
    </div>
  );
}
