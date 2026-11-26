import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle = 'Hotel Sea Lord Mumbai',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F3EFEA] via-[#FAF8F6] to-[#EDE5DC] text-[#574E4A] p-6 text-center ${className}`}
      >
        <Building2 className="h-8 w-8 text-[#A61C24]" aria-hidden="true" />
        <span className="font-serif text-base font-medium text-[#1A1615]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
