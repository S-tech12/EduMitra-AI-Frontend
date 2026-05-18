import React from 'react';

export default function GradientText({ children, className = "" }) {
  return (
    <span className={`bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-purple-400 ${className}`}>
      {children}
    </span>
  );
}
