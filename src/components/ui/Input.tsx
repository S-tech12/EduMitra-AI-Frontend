import * as React from "react";
import { clsx } from "clsx";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, icon, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);

    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="text-sm font-medium text-zinc-300 block">
            {label}
          </label>
        )}
        <div
          className={clsx(
            "relative p-[1px] rounded-xl overflow-hidden backdrop-blur-sm",
            className
          )}
        >
          {/* Base border */}
          <div className={clsx("absolute inset-0 transition-opacity duration-300", error ? "bg-red-500" : "bg-zinc-800")} />
          
          {/* Gradient border on focus */}
          <div 
            className={clsx(
              "absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#a855f7_0%,#ec4899_33%,#3b82f6_66%,#a855f7_100%)] transition-opacity duration-300",
              isFocused && !error ? "opacity-100" : "opacity-0"
            )}
          />
          
          {/* Inner content */}
          <div className="relative flex items-center rounded-xl bg-zinc-900/90 w-full h-full">
            {icon && (
              <div className="pl-4 text-zinc-500">
                {icon}
              </div>
            )}
            <input
              type={type}
              autoComplete="off"
              className={clsx(
                "w-full bg-transparent text-white px-4 py-3 text-sm focus:outline-none placeholder-zinc-600 rounded-xl",
                icon && "pl-2"
              )}
              ref={ref}
              onFocus={(e) => {
                setIsFocused(true);
                props.onFocus?.(e);
              }}
              onBlur={(e) => {
                setIsFocused(false);
                props.onBlur?.(e);
              }}
              {...props}
            />
          </div>
        </div>
        {error && (
          <p className="text-xs text-red-400 mt-1">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
