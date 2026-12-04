import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Emblem used in the eyebrow pill, as introduced by the UI redesign. */
export const PAGE_HEADER_EMBLEM = "/images/emblem-ashoka-transparent.png"

export interface PageHeaderImage {
  src: string
  alt: string
  /** Tailwind size classes for the thumbnail, e.g. "h-24 w-20". */
  className?: string
}

/**
 * Shared page banner from the redesign: parchment gradient panel with a brass
 * hairline, an optional eyebrow pill, a Cinzel title, supporting copy, optional
 * decorative thumbnails (hidden on small screens) and optional actions.
 */
export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
  images,
  className,
}: {
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
  eyebrow?: ReactNode
  images?: PageHeaderImage[]
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-brass/30 bg-gradient-to-r from-white via-parchment to-parchment-deep p-5 shadow-sm sm:p-6",
        className,
      )}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          {eyebrow ? (
            <div className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-full border border-brass/40 bg-brass/15 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-primary uppercase">
              <img src={PAGE_HEADER_EMBLEM} alt="" aria-hidden="true" className="size-3.5 shrink-0 object-contain" />
              <span className="truncate">{eyebrow}</span>
            </div>
          ) : null}
          <h1 className="font-legal-title text-2xl font-bold tracking-tight text-balance text-ink sm:text-3xl">
            {title}
          </h1>
          {description ? (
            <div className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</div>
          ) : null}
        </div>
        {images?.length || actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {images?.length ? (
              <div className="hidden items-center gap-3 sm:flex">
                {images.map((image) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    className={cn(
                      "rounded-xl border border-brass/40 object-cover shadow-xs",
                      image.className ?? "h-24 w-20",
                    )}
                  />
                ))}
              </div>
            ) : null}
            {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}
