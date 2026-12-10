'use client';

import Image, { ImageProps } from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

// next/image that shows a pulsing gray skeleton until the image finishes loading
export default function SkeletonImage({ className, onLoad, onError, ...props }: ImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Images served from cache can finish loading before hydration, so onLoad never fires
  useEffect(() => {
    const element = imageRef.current;
    if (element?.complete && element.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, []);

  return (
    <Image
      {...props}
      ref={imageRef}
      className={cn(
        'transition-opacity duration-300',
        isLoaded ? 'opacity-100' : 'animate-pulse bg-gray-200',
        className
      )}
      onLoad={(event) => {
        setIsLoaded(true);
        onLoad?.(event);
      }}
      onError={(event) => {
        setIsLoaded(true);
        onError?.(event);
      }}
    />
  );
}
