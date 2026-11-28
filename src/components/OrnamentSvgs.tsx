import React from 'react';

interface VineCornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

export const VineCorner: React.FC<VineCornerProps> = ({ position, className = '' }) => {
  const rotation =
    position === 'top-left'
      ? ''
      : position === 'top-right'
        ? '-scale-x-100'
        : position === 'bottom-left'
          ? '-scale-y-100'
          : '-scale-x-100 -scale-y-100';

  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${rotation} ${className}`}
    >
      {/* Main curling stem */}
      <path
        d="M8 62 C7 42, 10 24, 22 14 C32 6, 48 7, 63 8"
        stroke="#473226"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Delicate inner tendril curl */}
      <path
        d="M15 36 C21 31, 25 24, 20 19 C17 16, 13 19, 16 22"
        stroke="#473226"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M36 11 C40 16, 46 18, 50 14 C52 12, 50 9, 47 11"
        stroke="#473226"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Sage leaves along vertical & horizontal arms */}
      <path
        d="M8 46 C2 43, 2 35, 9 34 C12 39, 11 44, 8 46 Z"
        fill="#9AB388"
        stroke="#473226"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M11 28 C16 27, 20 31, 17 36 C13 35, 10 31, 11 28 Z"
        fill="#C6D7B7"
        stroke="#473226"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M28 9 C26 3, 33 1, 37 6 C35 10, 31 11, 28 9 Z"
        fill="#9AB388"
        stroke="#473226"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M49 8 C53 2, 60 3, 59 9 C55 11, 51 10, 49 8 Z"
        fill="#C6D7B7"
        stroke="#473226"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Tiny 5-petal blossom in corner */}
      <g transform="translate(15, 14)">
        <circle cx="0" cy="-4.5" r="3" fill="#F3C7D0" stroke="#473226" strokeWidth="1.3" />
        <circle cx="4.3" cy="-1.4" r="3" fill="#F3C7D0" stroke="#473226" strokeWidth="1.3" />
        <circle cx="2.7" cy="3.6" r="3" fill="#F3C7D0" stroke="#473226" strokeWidth="1.3" />
        <circle cx="-2.7" cy="3.6" r="3" fill="#F3C7D0" stroke="#473226" strokeWidth="1.3" />
        <circle cx="-4.3" cy="-1.4" r="3" fill="#F3C7D0" stroke="#473226" strokeWidth="1.3" />
        <circle cx="0" cy="0" r="2.1" fill="#B84759" stroke="#473226" strokeWidth="1.1" />
      </g>

      {/* Small lilac berry dot */}
      <circle cx="9" cy="57" r="2.2" fill="#C7B6D1" stroke="#473226" strokeWidth="1.2" />
      <circle cx="62" cy="8" r="2" fill="#C7B6D1" stroke="#473226" strokeWidth="1.2" />
    </svg>
  );
};

export const VineDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 24"
    fill="none"
    aria-hidden="true"
    className={`w-full max-w-[240px] h-5 mx-auto select-none ${className}`}
  >
    <path
      d="M14 12 C48 12, 68 8, 96 12 C110 14, 118 12, 122 12"
      stroke="#473226"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M138 12 C142 12, 150 14, 164 12 C192 8, 212 12, 246 12"
      stroke="#473226"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Leaves left */}
    <path
      d="M52 11 C49 5, 57 3, 60 9 C57 12, 54 12, 52 11 Z"
      fill="#9AB388"
      stroke="#473226"
      strokeWidth="1.3"
    />
    <path
      d="M84 12 C88 18, 80 20, 77 14 C79 11, 82 11, 84 12 Z"
      fill="#C6D7B7"
      stroke="#473226"
      strokeWidth="1.3"
    />
    {/* Leaves right */}
    <path
      d="M208 11 C211 5, 203 3, 200 9 C203 12, 206 12, 208 11 Z"
      fill="#9AB388"
      stroke="#473226"
      strokeWidth="1.3"
    />
    <path
      d="M176 12 C172 18, 180 20, 183 14 C181 11, 178 11, 176 12 Z"
      fill="#C6D7B7"
      stroke="#473226"
      strokeWidth="1.3"
    />
    {/* Center blossom */}
    <circle cx="130" cy="8" r="2.4" fill="#F3C7D0" stroke="#473226" strokeWidth="1.1" />
    <circle cx="134" cy="12" r="2.4" fill="#F3C7D0" stroke="#473226" strokeWidth="1.1" />
    <circle cx="130" cy="16" r="2.4" fill="#F3C7D0" stroke="#473226" strokeWidth="1.1" />
    <circle cx="126" cy="12" r="2.4" fill="#F3C7D0" stroke="#473226" strokeWidth="1.1" />
    <circle cx="130" cy="12" r="1.8" fill="#B84759" stroke="#473226" strokeWidth="1" />
  </svg>
);

export const TabMotifIcon: React.FC<{
  kind: 'fortunes' | 'quests' | 'compliments' | 'collection';
  className?: string;
}> = ({ kind, className = 'w-4 h-4' }) => {
  if (kind === 'fortunes') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
        <path
          d="M12.5 3.2A6.6 6.6 0 1 0 16.8 13.5A5.3 5.3 0 0 1 12.5 3.2Z"
          fill="#F6EEDC"
          stroke="#473226"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="14.5" cy="5.5" r="1.1" fill="#B84759" />
      </svg>
    );
  }
  if (kind === 'quests') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
        <circle cx="10" cy="10" r="6.8" fill="#F6EEDC" stroke="#473226" strokeWidth="1.5" />
        <path
          d="M10 5.4 L11.8 10 L10 14.6 L8.2 10 Z"
          fill="#B84759"
          stroke="#473226"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === 'collection') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
        <path
          d="M10 2.6 L12.2 7.2 L17.2 7.9 L13.6 11.4 L14.5 16.4 L10 14 L5.5 16.4 L6.4 11.4 L2.8 7.9 L7.8 7.2 Z"
          fill="#F6EEDC"
          stroke="#473226"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10 16.2 C10 16.2 3.8 12.1 3.8 7.5 C3.8 5.4 5.5 3.9 7.4 3.9 C8.6 3.9 9.5 4.5 10 5.4 C10.5 4.5 11.4 3.9 12.6 3.9 C14.5 3.9 16.2 5.4 16.2 7.5 C16.2 12.1 10 16.2 10 16.2 Z"
        fill="#B84759"
        stroke="#473226"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
};
