"use client"

import { useState, useEffect, useRef } from 'react'

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string
}

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1531297172864-bdf5664c2411?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1526406915894-7bcd65f60845?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
];

export default function SafeImage({ 
  src, 
  alt = "Image", 
  fallbackSrc, 
  ...props 
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [hasError, setHasError] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  const resolvedFallback = fallbackSrc || FALLBACK_IMAGES[alt.length % FALLBACK_IMAGES.length];

  useEffect(() => {
    // Check if the image already errored before React hydrated
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalHeight === 0) {
      if (!hasError) {
        setImgSrc(resolvedFallback)
        setHasError(true)
      }
    }
  }, [hasError, resolvedFallback])

  return (
    <img
      {...props}
      ref={imgRef}
      src={imgSrc || resolvedFallback}
      alt={alt}
      onError={() => {
        if (!hasError) {
          setImgSrc(resolvedFallback)
          setHasError(true)
        }
      }}
    />
  )
}
