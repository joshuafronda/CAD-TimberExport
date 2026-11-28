'use client';

import React, { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { Trees } from 'lucide-react';

interface SafeImageProps {
  src: StaticImageData | string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
}

export default function SafeImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  priority = false,
  className = '',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e8ede9] via-[#dce4de] to-[#cdd8d0] text-[#1b4d3e] p-6 text-center ${
          fill ? 'absolute inset-0 w-full h-full' : 'w-full h-full min-h-[220px]'
        }`}
        role="img"
        aria-label={alt}
      >
        <Trees className="w-8 h-8 mb-2 opacity-75" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-tight text-[#111916]/80">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
