import React, { useState } from 'react';
import { MEDIA_ASSETS, MediaAssetKey } from '../data/assets';

interface EditorialImageProps {
  assetKey: MediaAssetKey;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  priority?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  assetKey,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'object-center',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);
  const src = MEDIA_ASSETS[assetKey];

  if (failed) {
    return (
      <div
        className={`relative flex items-center justify-center bg-gradient-to-br from-[#FFF9F6] via-[#F8D5C3] to-[#FFAE91]/70 text-[#352B3D] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="px-6 text-center">
          <p className="font-serif text-xl italic text-[#352B3D]">Marry Me</p>
          <p className="mt-1 text-xs text-[#8E6478]">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F8D5C3]/45 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
        className={`block h-full w-full max-w-full object-cover ${objectPosition} ${imgClassName}`}
      />
    </div>
  );
};
