import React from 'react';

interface SparkMarkProps {
  className?: string;
}

export const SparkMark: React.FC<SparkMarkProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M5 24V10.5C5 8.567 6.567 7 8.5 7C9.68 7 10.78 7.59 11.43 8.57L16 15.5L20.57 8.57C21.22 7.59 22.32 7 23.5 7C25.433 7 27 8.567 27 10.5V24"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 2.5L17.3 5.7L20.5 7L17.3 8.3L16 11.5L14.7 8.3L11.5 7L14.7 5.7L16 2.5Z"
      fill="currentColor"
    />
  </svg>
);
