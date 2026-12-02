"use client";

import * as React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { PublicGalleryItem } from "@/lib/queries";

export function PhotoGalleryGrid({ items }: { items: PublicGalleryItem[] }) {
  const t = useTranslations("gallery");
  const tCommon = useTranslations("common");
  const [selected, setSelected] = React.useState<PublicGalleryItem | null>(null);

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
        {t("emptyPhotos")}
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group overflow-hidden rounded-lg border bg-card text-left shadow-card transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
              {item.imagePath ? (
                <Image
                  src={item.imagePath}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : null}
            </div>
            <div className="space-y-1 p-4">
              <h3 className="font-serif text-base font-semibold text-foreground">
                {item.title}
              </h3>
              {item.caption ? (
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {item.caption}
                </p>
              ) : null}
            </div>
          </button>
        ))}
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          closeLabel={tCommon("close")}
          className="max-w-3xl"
        >
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle>{selected.title}</DialogTitle>
                {selected.caption ? (
                  <DialogDescription>{selected.caption}</DialogDescription>
                ) : null}
              </DialogHeader>
              {selected.imagePath ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-secondary">
                  <Image
                    src={selected.imagePath}
                    alt={selected.title}
                    fill
                    sizes="(max-width: 768px) 95vw, 768px"
                    className="object-contain"
                  />
                </div>
              ) : null}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

export function VideoGalleryGrid({ items }: { items: PublicGalleryItem[] }) {
  const t = useTranslations("gallery");
  const tCommon = useTranslations("common");
  const [selected, setSelected] = React.useState<PublicGalleryItem | null>(null);
  const [failedThumbIds, setFailedThumbIds] = React.useState<Set<number>>(
    () => new Set()
  );

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
        {t("emptyVideos")}
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const thumbFailed = failedThumbIds.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              aria-label={t("playVideoLabel", { title: item.title })}
              onClick={() => setSelected(item)}
              className="group overflow-hidden rounded-lg border bg-card text-left shadow-card transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-brand-900">
                {item.youtubeId && !thumbFailed ? (
                  <Image
                    src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={() =>
                      setFailedThumbIds((prev) => new Set(prev).add(item.id))
                    }
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-brand-900 p-4 text-center text-sm font-medium text-brand-100">
                    {item.title}
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card transition-transform group-hover:scale-105">
                    <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="space-y-1 p-4">
                <h3 className="font-serif text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                {item.caption ? (
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {item.caption}
                  </p>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          closeLabel={tCommon("close")}
          className="max-w-3xl"
        >
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle>{selected.title}</DialogTitle>
                {selected.caption ? (
                  <DialogDescription>{selected.caption}</DialogDescription>
                ) : null}
              </DialogHeader>
              {selected.youtubeId ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-brand-900">
                  <iframe
                    className="h-full w-full border-0"
                    src={`https://www.youtube-nocookie.com/embed/${selected.youtubeId}?autoplay=1&rel=0`}
                    title={selected.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ) : null}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
