"use client";

import * as React from "react";
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  ClipboardList, 
  History, 
  MessageSquare, 
  User, 
  Settings, 
  LogOut,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { FeatureAvailabilityWrapper } from "./FeatureAvailabilityWrapper";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Calendar, label: "Timetable", href: "/timetable" },
  { icon: BookOpen, label: "Understand Topics", href: "/dashboard/understand", locked: true },
  { icon: ClipboardList, label: "Quiz/Test", href: "/dashboard/quiz", locked: true },
  { icon: History, label: "Previous Results", href: "/dashboard/results", locked: true },
  { icon: MessageSquare, label: "Chat History", href: "/dashboard/chats", locked: true },
  { icon: User, label: "Profile", href: "/profile" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

import { useAuth } from "@/src/context/AuthContext";
import { LogoutModal } from "../ui/LogoutModal";
import { Avatar } from "../ui/Avatar";

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = React.useState(false);
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const handleLogoutConfirm = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
    } finally {
      setIsLoggingOut(false);
      setIsLogoutModalOpen(false);
    }
  };

  return (
    <div className="w-64 h-screen bg-black border-r border-zinc-800 flex flex-col fixed left-0 top-0 z-30">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2 border-bottom border-zinc-800">
        <Sparkles className="text-indigo-500" size={24} />
        <div>
          <h1 className="text-lg font-bold text-white">EduMitra AI</h1>
          <p className="text-xs text-zinc-500">Next-Gen Learning</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const linkContent = (
            <div
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 w-full cursor-pointer",
                isActive 
                  ? "bg-indigo-600/10 text-indigo-400" 
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </div>
          );

          if (item.locked) {
            return (
              <FeatureAvailabilityWrapper key={item.href} isLocked={true} featureName={item.label}>
                {linkContent}
              </FeatureAvailabilityWrapper>
            );
          }

          return (
            <Link key={item.href} href={item.href}>
              {linkContent}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-zinc-800">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/50 backdrop-blur-sm">
          <Avatar 
            name={user?.fullName || user?.username} 
            size="md" 
            className="border border-zinc-800"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.fullName || user?.username || "User"}</p>
            <p className="text-xs text-zinc-500 truncate">Standard {user?.standard || "N/A"}</p>
          </div>
        </div>
        
        <button 
          onClick={() => setIsLogoutModalOpen(true)}
          className="w-full mt-2 flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>

      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleLogoutConfirm}
        isLoading={isLoggingOut}
      />
    </div>
  );
}
