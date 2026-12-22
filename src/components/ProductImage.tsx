"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Real photo layered over the gradient; fades in on load, hides itself on error. */
export default function ProductImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  // If the image is already complete (e.g. served from cache) the onLoad event
  // may fire before React attaches the handler — check on mount.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete) {
      if (el.naturalWidth > 0) setLoaded(true);
      else setFailed(true);
    }
  }, []);

  if (failed) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={cn(
        "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 group-hover:scale-105",
        loaded ? "opacity-100" : "opacity-0",
      )}
    />
  );
}
