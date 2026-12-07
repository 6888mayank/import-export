import React from "react";

interface GrainEmblemProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Custom geometric grain sheaf emblem for the corporate identity.
 */
export function GrainEmblem({
  className = "h-10 w-10",
  tone = "dark",
}: GrainEmblemProps) {
  const strokeColor = tone === "light" ? "#E8D8B5" : "#133829";
  const accentColor = "#C8A45D";

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="8"
        stroke={accentColor}
        strokeWidth="1.5"
      />
      {/* Central grain stalk */}
      <path
        d="M22 34V11"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Paired stylized rice kernels */}
      <path
        d="M22 14C19.5 14 17.5 12.2 17.5 9.8C19.8 9.8 22 11.5 22 14Z"
        fill={accentColor}
      />
      <path
        d="M22 14C24.5 14 26.5 12.2 26.5 9.8C24.2 9.8 22 11.5 22 14Z"
        fill={accentColor}
      />
      <path
        d="M22 20.5C18.5 20.5 15.8 18.2 15.8 15.2C18.8 15.2 22 17.4 22 20.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M22 20.5C25.5 20.5 28.2 18.2 28.2 15.2C25.2 15.2 22 17.4 22 20.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M22 27C18.5 27 15.8 24.7 15.8 21.7C18.8 21.7 22 23.9 22 27Z"
        fill={accentColor}
        fillOpacity="0.85"
      />
      <path
        d="M22 27C25.5 27 28.2 24.7 28.2 21.7C25.2 21.7 22 23.9 22 27Z"
        fill={accentColor}
        fillOpacity="0.85"
      />
      {/* Horizon trade arc */}
      <path
        d="M12 32.5C15 30.8 18.4 30 22 30C25.6 30 29 30.8 32 32.5"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
