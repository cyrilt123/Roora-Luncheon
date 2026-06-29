import React, { useState, useEffect, ImgHTMLAttributes } from "react";

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallbackSrc: string;
  alt?: string;
  className?: string;
  id?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

export default function SafeImage({ src, fallbackSrc, alt, className, id, referrerPolicy, ...props }: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  // If the src prop changes, reset state
  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
  }, [src]);

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      className={className}
      id={id}
      referrerPolicy={referrerPolicy}
      onError={() => {
        if (!hasError) {
          setHasError(true);
          setCurrentSrc(fallbackSrc);
        }
      }}
    />
  );
}
