import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackLabel = 'INOVSaúde',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F0E8] via-[#ECE6DA] to-[#E2ECEC] px-6 text-center"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="text-[#0F4C54]/60 mb-3"
        >
          <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1" />
          <path
            d="M12 18.5C12 14.5 14.7 12 18 12C21.3 12 24 14.5 24 18.5C24 21.8 22.3 24 20.6 24C19.6 24 18.9 22.2 18 22.2C17.1 22.2 16.4 24 15.4 24C13.7 24 12 21.8 12 18.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-display text-lg tracking-wide text-[#0F4C54]/80">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
