import React from 'react';

export function RouteMateAppIcon({ size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="routemate-app-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="48%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#routemate-app-bg)" />
      <rect x="3" y="3" width="58" height="58" rx="17" stroke="white" strokeOpacity="0.28" strokeWidth="1.5" />
      <path
        d="M44.5 19.5L19.5 30.2L29.2 33.8L32.8 43.5L44.5 19.5Z"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29.2 33.8L37.5 26.5"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="18.5" cy="45.5" r="5" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2.2" />
    </svg>
  );
}
