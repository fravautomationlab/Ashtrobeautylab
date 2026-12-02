import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  label?: string;
  className?: string;
}

export function StudioImage({ src, alt, label, className = '' }: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#231F1B] via-[#1C1815] to-[#141210] text-[#D4B483] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 opacity-70 mb-2" aria-hidden="true" />
        <span className="font-display text-lg text-[#FAF9F6]">{label ?? alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
