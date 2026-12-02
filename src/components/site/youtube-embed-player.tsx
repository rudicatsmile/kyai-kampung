"use client";

import * as React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface YouTubeEmbedPlayerProps {
  youtubeId: string;
  title: string;
  playLabel?: string;
  posterImage?: string;
  className?: string;
  priority?: boolean;
}

export function YouTubeEmbedPlayer({
  youtubeId,
  title,
  playLabel = "Putar Video",
  posterImage,
  className,
  priority = false,
}: YouTubeEmbedPlayerProps) {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [thumbFailed, setThumbFailed] = React.useState(false);

  const thumbnailSrc =
    posterImage || `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  if (isPlaying) {
    return (
      <div
        className={cn(
          "relative aspect-video w-full overflow-hidden rounded-lg bg-brand-900",
          className
        )}
      >
        <iframe
          className="h-full w-full border-0"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-lg border bg-brand-900",
        className
      )}
    >
      {!thumbFailed ? (
        <Image
          src={thumbnailSrc}
          alt={title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 800px"
          className="object-cover"
          onError={() => setThumbFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-brand-900 p-6 text-center text-brand-100">
          <p className="font-serif text-lg font-medium">{title}</p>
        </div>
      )}

      <div className="absolute inset-0 flex items-center justify-center bg-black/35 p-4">
        <Button
          type="button"
          size="lg"
          onClick={() => setIsPlaying(true)}
          aria-label={`${playLabel}: ${title}`}
          className="gap-2.5 bg-primary px-6 text-base font-semibold text-primary-foreground hover:bg-brand-600"
        >
          <Play className="h-5 w-5 fill-current" aria-hidden="true" />
          <span>{playLabel}</span>
        </Button>
      </div>
    </div>
  );
}
