import * as React from "react";
import { clsx } from "clsx";

interface AvatarProps {
  src?: string;
  name?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const Avatar = ({ src, name, size = "md", className }: AvatarProps) => {
  const getInitials = (fullName?: string) => {
    if (!fullName) return "U";
    const parts = fullName.split(" ");
    if (parts.length >= 2) {
      return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
    }
    return fullName.charAt(0).toUpperCase();
  };

  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
    xl: "w-16 h-16 text-xl",
  };

  return (
    <div
      className={clsx(
        "relative flex items-center justify-center rounded-full overflow-hidden shrink-0",
        sizeClasses[size],
        !src && "bg-gradient-to-br from-indigo-500 to-purple-600 font-bold text-white shadow-lg shadow-indigo-500/20",
        className
      )}
    >
      {src ? (
        <img
          src={src}
          alt={name || "User Avatar"}
          className="w-full h-full object-cover"
        />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
};

export { Avatar };
