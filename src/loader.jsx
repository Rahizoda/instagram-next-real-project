"use client"
import React from 'react';

export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <svg
        viewBox="25 25 50 50"
        className="w-14 h-14 animate-spin"
      >
        <circle
          cx="50"
          cy="50"
          r="20"
          fill="none"
          stroke="hsl(214, 97%, 59%)"
          strokeWidth="2"
          strokeDasharray="90, 200"
          strokeDashoffset="0"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
