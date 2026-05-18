import * as React from "react";
import { Button } from "../ui/Button";
import { Download } from "lucide-react";

interface DownloadPDFButtonProps {
  timetableName: string;
  className?: string;
}

export function DownloadPDFButton({ timetableName, className }: DownloadPDFButtonProps) {
  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click propagation
    window.print();
  };

  return (
    <Button 
      variant="secondary"
      size="sm" 
      onClick={handleDownload} 
      className={`bg-zinc-900 border-zinc-800 text-xs font-semibold py-1.5 hover:bg-zinc-850 hover:border-zinc-700 text-white ${className}`}
    >
      <Download size={14} className="mr-1.5" /> Download PDF
    </Button>
  );
}
