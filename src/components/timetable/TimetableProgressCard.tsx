import * as React from "react";
import { Card } from "../ui/Card";
import { ProgressBar } from "../ui/ProgressBar";
import { LucideIcon } from "lucide-react";

interface TimetableProgressCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color?: "indigo" | "amber" | "emerald" | "purple" | "rose";
  progress?: number;
}

export function TimetableProgressCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "indigo",
  progress
}: TimetableProgressCardProps) {
  const colorMap = {
    indigo: { bg: "bg-indigo-500/10", text: "text-indigo-400", bar: "from-indigo-600 to-indigo-400" },
    amber: { bg: "bg-amber-500/10", text: "text-amber-400", bar: "from-amber-600 to-amber-400" },
    emerald: { bg: "bg-emerald-500/10", text: "text-emerald-400", bar: "from-emerald-600 to-emerald-400" },
    purple: { bg: "bg-purple-500/10", text: "text-purple-400", bar: "from-purple-600 to-purple-400" },
    rose: { bg: "bg-rose-500/10", text: "text-rose-400", bar: "from-rose-600 to-rose-400" }
  };

  const selectedColor = colorMap[color] || colorMap.indigo;

  return (
    <Card className="p-5 flex flex-col justify-between bg-zinc-950/40 border-zinc-800/40 min-h-[120px]" glow>
      <div className="flex justify-between items-start gap-3">
        <div className="space-y-0.5 min-w-0 flex-1">
          <p className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase truncate">{title}</p>
          <p className="text-xl md:text-2xl font-black bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent truncate">{value}</p>
        </div>
        <div className={`p-2.5 rounded-lg flex-shrink-0 ${selectedColor.bg} ${selectedColor.text}`}>
          <Icon size={20} />
        </div>
      </div>
      <div className="space-y-1.5 mt-3 min-w-0">
        {subtitle && <p className="text-[11px] text-zinc-400 font-medium leading-relaxed truncate">{subtitle}</p>}
        {progress !== undefined && (
          <ProgressBar value={progress} color={selectedColor.bar} height="h-1.5" />
        )}
      </div>
    </Card>
  );
}
