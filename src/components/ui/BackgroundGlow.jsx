import React from 'react';

export default function BackgroundGlow({ color = "indigo", position = "top-left" }) {
  const positions = {
    "top-left": "top-[-20%] left-[-10%]",
    "bottom-right": "bottom-[-20%] right-[-10%]"
  };

  const colors = {
    indigo: "bg-indigo-600/30 blur-[100px]",
    purple: "bg-purple-600/20 blur-[120px]"
  };

  return (
    <div className={`absolute ${positions[position]} w-[500px] h-[500px] rounded-full ${colors[color] || colors.indigo} z-0`} />
  );
}
