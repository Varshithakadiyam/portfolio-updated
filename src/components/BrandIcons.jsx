import React from 'react';

// Custom SVG for GitHub
export function GithubIcon({ size = 20, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

// Custom SVG for LinkedIn
export function LinkedinIcon({ size = 20, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// Custom SVG for LeetCode
export function LeetcodeIcon({ size = 20, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Official LeetCode symbol path */}
      <path d="M16.102 17.93l-2.69 2.607c-.466.467-1.06.661-1.616.608-.558-.053-1.083-.348-1.465-.74L5.105 15.06c-.378-.38-.58-.885-.6-1.396-.02-.51.144-1.016.516-1.387l5.378-5.36c.381-.38.892-.58 1.408-.598.515-.018 1.02.15 1.385.52l2.67 2.656c.772.77 2.03.77 2.8 0 .77-.77.77-2.03 0-2.8l-2.67-2.655a6.002 6.002 0 00-4.148-1.782 5.992 5.992 0 00-4.195 1.765l-5.38 5.36c-2.316 2.31-2.316 6.06 0 8.37l5.228 5.347c1.176 1.201 2.766 1.866 4.43 1.82 1.666-.047 3.207-.751 4.298-1.93l2.69-2.606c.78-.78.78-2.043 0-2.822a1.986 1.986 0 00-2.802 0zM11.5 12h-4v2h4v-2z" />
    </svg>
  );
}
