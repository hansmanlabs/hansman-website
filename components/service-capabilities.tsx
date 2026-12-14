"use client";

import { useRef } from "react";

const visibleCount = 5;

export function ServiceCapabilities({
  serviceId,
  serviceTitle,
  capabilities,
}: {
  serviceId: string;
  serviceTitle: string;
  capabilities: readonly string[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const remainingCount = capabilities.length - visibleCount;
  const titleId = `${serviceId}-capabilities-title`;

  return (
    <>
      <ul className="mt-5 space-y-2 text-[0.875rem] leading-snug">
        {capabilities.slice(0, visibleCount).map((capability) => (
          <li key={capability} className="flex gap-2">
            <span aria-hidden="true">✓</span>
            <span>{capability}</span>
          </li>
        ))}
        {remainingCount > 0 && (
          <li className="pt-1">
            <button
              type="button"
              className="link cursor-pointer font-semibold opacity-80 transition-opacity hover:opacity-100"
              onClick={() => dialogRef.current?.showModal()}
              aria-haspopup="dialog"
            >
              + {remainingCount} more
            </button>
          </li>
        )}
      </ul>

      {remainingCount > 0 && (
        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          className="m-auto max-h-[min(80vh,40rem)] w-[calc(100%_-_2rem)] max-w-[36rem] overflow-y-auto rounded-[1.75rem] border-0 bg-canvas p-0 text-ink shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-[2px]"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <div className="p-7 sm:p-9">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm font-semibold text-muted">Core capabilities</p>
                <h4 id={titleId} className="mt-2 text-[1.625rem] leading-tight font-semibold tracking-[-0.025em]">
                  {serviceTitle}
                </h4>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-paper text-xl transition-colors hover:bg-sage/40"
                  aria-label="Close capabilities"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </form>
            </div>

            <ul className="mt-7 space-y-3">
              {capabilities.map((capability) => (
                <li key={capability} className="flex gap-3">
                  <span className="font-semibold" aria-hidden="true">
                    ✓
                  </span>
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        </dialog>
      )}
    </>
  );
}
