import * as React from "react";
import { clsx } from "clsx";

interface FormSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
}

const FormSection = ({ title, description, children, className, ...props }: FormSectionProps) => {
  return (
    <div className={clsx("space-y-6 w-full max-w-sm mx-auto", className)} {...props}>
      {(title || description) && (
        <div className="text-center mb-6">
          {title && <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-purple-400 mb-2">{title}</h1>}
          {description && <p className="text-zinc-400 text-sm">{description}</p>}
        </div>
      )}
      {children}
    </div>
  );
};

export { FormSection };
