import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  titleFallback?: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  titleFallback,
  className = '',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-zinc-100 border border-zinc-200 text-zinc-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-6 h-6 text-zinc-400 mb-2" strokeWidth={1.5} />
        <span className="font-serif text-sm italic text-zinc-600 max-w-xs">
          {titleFallback || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
