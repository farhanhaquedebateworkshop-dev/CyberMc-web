import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle = 'CyberMc world view',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col justify-end p-6 bg-[#E5E7EB] dark:bg-[#1A1E26] text-[#525866] dark:text-[#9AA2B1] ${className}`}
        role="img"
        aria-label={alt}
      >
        <p className="text-sm font-medium text-[#111318] dark:text-[#F0F2F5]">{fallbackTitle}</p>
        <p className="text-xs mt-1">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E5E7EB] dark:bg-[#171B22] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
