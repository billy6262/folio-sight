import { useCallback, useEffect, useState } from "react";
import type { Screenshot } from "@/types";

interface ScreenshotGalleryProps {
  screenshots: Screenshot[];
}

export default function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;

  const close = useCallback(() => setActiveIndex(null), []);

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + delta + screenshots.length) % screenshots.length;
      });
    },
    [screenshots.length],
  );

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    // Lock background scroll while the lightbox owns the viewport.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, step]);

  if (screenshots.length === 0) return null;

  const active = activeIndex === null ? null : screenshots[activeIndex];

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {screenshots.map((shot, index) => (
          <li key={shot.src}>
            <figure className="surface overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="block w-full"
                aria-label={`Enlarge screenshot: ${shot.caption}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full border-b border-navy-200 object-cover object-top transition-opacity hover:opacity-90 dark:border-navy-800"
                />
              </button>
              <figcaption className="px-4 py-3 text-xs leading-relaxed text-navy-500 dark:text-navy-400">
                {shot.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={close}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-navy-950/90 p-4 backdrop-blur-sm"
        >
          <img
            src={active.src}
            alt={active.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] max-w-full rounded-lg object-contain shadow-2xl"
          />
          <p className="max-w-prose text-center text-sm text-navy-200">{active.caption}</p>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="rounded-lg border border-navy-700 px-3 py-1.5 text-sm text-navy-200 hover:bg-navy-800"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="rounded-lg border border-navy-700 px-3 py-1.5 text-sm text-navy-200 hover:bg-navy-800"
                >
                  Next →
                </button>
              </>
            )}
            <button
              type="button"
              onClick={close}
              autoFocus
              className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-navy-900 hover:bg-navy-100"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
