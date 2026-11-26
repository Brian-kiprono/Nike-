import React, { useState } from 'react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  fallbackTitle = 'NIKE',
  fallbackSubtitle = 'MOVE BEYOND',
}: MediaFrameProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-black text-zinc-400 p-6 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 120 44"
          className="w-16 h-6 fill-zinc-700 mb-3"
          aria-hidden="true"
        >
          <path d="M119.2 1.4C96.4 10.6 46.8 29.3 25.1 35.1c-10.7 2.9-18.8 1.5-21.6-4.5-2.7-5.8 0.3-15.2 9.4-27.7-4.8 6.4-7.8 13.7-5.7 18.8 2.2 5.4 9.7 6.3 19.6 3.5C47.7 19.3 95.3 5.2 119.2 1.4z" />
        </svg>
        <p className="font-display text-lg tracking-wider text-zinc-200 uppercase">
          {fallbackTitle}
        </p>
        <p className="font-mono-tabular text-[11px] tracking-widest text-zinc-500 mt-1">
          {fallbackSubtitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
      loading="lazy"
    />
  );
}
