"use client";

import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { Loader } from "@/components/ui/loader";

const MAX_WAIT_MS = 1000;

const isInFirstScreen = (image: HTMLImageElement) =>
  image.getBoundingClientRect().top < window.innerHeight;

export function RevealWhenImagesReady({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const images = [...(ref.current?.querySelectorAll("img") ?? [])].filter(
      isInFirstScreen
    );

    // 🖼️ decode() resolves once the image can be painted in one go; allSettled keeps a 404 from blocking the others
    const decoded = Promise.allSettled(images.map((image) => image.decode()));
    const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS));

    Promise.race([decoded, timeout]).then(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative">
      {!ready && (
        <div className="absolute inset-0 grid place-items-center">
          <Loader label="Chargement" />
        </div>
      )}
      <div
        className={cn(
          "transition-opacity duration-150 motion-reduce:transition-none",
          ready ? "opacity-100" : "opacity-0"
        )}
        inert={!ready}
        ref={ref}
      >
        {children}
      </div>
    </div>
  );
}
