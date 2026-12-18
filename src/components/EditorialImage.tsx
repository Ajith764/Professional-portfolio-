import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackLabel,
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-200 via-slate-100 to-sky-100 text-slate-600 dark:from-[#0f1a2d] dark:via-[#12223a] dark:to-[#0c1626] dark:text-slate-300 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="h-8 w-8 opacity-60" aria-hidden="true" />
        <span className="text-sm font-medium tracking-wide">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
