"use client";

import * as React from "react";
import Image from "next/image";
import { Headphones, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface SermonThumbnailProps {
  youtubeId: string | null;
  title: string;
  audioFallbackLabel: string;
  videoFallbackLabel: string;
  sizes: string;
  className?: string;
}

export function SermonThumbnail({
  youtubeId,
  title,
  audioFallbackLabel,
  videoFallbackLabel,
  sizes,
  className,
}: SermonThumbnailProps) {
  const [failed, setFailed] = React.useState(false);

  if (youtubeId && !failed) {
    return (
      <Image
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt={title}
        fill
        sizes={sizes}
        className={cn(
          "object-cover transition-transform duration-300 group-hover:scale-105",
          className
        )}
        onError={() => setFailed(true)}
      />
    );
  }

  const Icon = youtubeId ? Play : Headphones;
  const label = youtubeId ? videoFallbackLabel : audioFallbackLabel;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-brand-800 p-6 text-center text-brand-50">
      <Icon className="h-9 w-9" aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
