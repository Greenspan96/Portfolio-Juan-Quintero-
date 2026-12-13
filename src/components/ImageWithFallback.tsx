import { useState, useEffect } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  onClick?: () => void;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackLabel,
  onClick,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br from-[#0D2137] via-[#152e4a] to-[#0D2137] text-white flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-brandOrange mb-2">
          architecture
        </span>
        <span className="font-oswald uppercase tracking-wider text-sm sm:text-base font-bold text-white max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onClick={onClick}
      onError={() => setHasError(true)}
    />
  );
}
