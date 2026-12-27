import React from "react";

export const Orn = ({ className = "" }) => (
  <svg
    className={`orn ${className}`}
    viewBox="0 0 180 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M8 10h58M114 10h58" opacity=".6" />
    <path
      d="M74 10c4-4 8-4 11 0-3 4-7 4-11 0zm32 0c-4-4-8-4-11 0 3 4 7 4 11 0z"
      fill="currentColor"
      stroke="none"
      opacity=".8"
    />
    <path d="M90 3l5 7-5 7-5-7z" fill="currentColor" />
  </svg>
);

export const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

export const TelIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L9.1 11a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9z" />
  </svg>
);

export const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const PATHS = {
  rings: (
    <>
      <circle cx="9.5" cy="14" r="4.8" />
      <circle cx="14.5" cy="14" r="4.8" />
      <path d="M12 4l1.2 2.4L15.6 7l-2.4.8L12 10.2 10.8 7.8 8.4 7l2.4-.6z" fill="currentColor" stroke="none" />
    </>
  ),
  spark: <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z" />,
  lotus: (
    <>
      <path d="M12 19c-2.5-3-2.5-7 0-11 2.5 4 2.5 8 0 11z" />
      <path d="M12 19c-4.5-1-7-4-7-7.5 3 1 5.5 3.5 7 7.5zm0 0c4.5-1 7-4 7-7.5-3 1-5.5 3.5-7 7.5z" />
    </>
  ),
  home: (
    <>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.7-9.2-9C1.4 7.3 4.2 4 7.8 4c1.9 0 3.4 1 4.2 2.4C12.8 5 14.3 4 16.2 4c3.6 0 6.4 3.3 5 7-1.7 4.3-9.2 9-9.2 9z" />,
  star: <path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9z" />,
  film: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M10 9l5 3-5 3z" />
    </>
  ),
  game: (
    <>
      <path d="M6 12h4m-2-2v4m7-1h.01M17 11h.01" />
      <rect x="2" y="7" width="20" height="10" rx="5" />
    </>
  ),
  petal: <path d="M12 3c4 4 6 8 4 13a4.5 4.5 0 0 1-8 0C6 11 8 7 12 3z" />,
  map: (
    <>
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  art: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-.5-1.5-.5-2.5 1-2 2.5-2H18a3 3 0 0 0 3-3c0-4.9-4-8.5-9-8.5z" />
      <circle cx="8" cy="11" r="1" />
      <circle cx="11" cy="7.5" r="1" />
      <circle cx="15.5" cy="8.5" r="1" />
    </>
  ),
  phone: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
};

export const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {PATHS[name] || PATHS.spark}
  </svg>
);
