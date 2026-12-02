"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NeutralCoverPlaceholder } from "@/components/site/neutral-cover-placeholder";
import { YouTubeEmbedPlayer } from "@/components/site/youtube-embed-player";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface HomeHeroProps {
  type: "photo" | "video";
  greeting: string;
  heading: string;
  tagline: string;
  posterImage?: string | null;
  posterAlt: string;
  youtubeId?: string | null;
  videoTitle: string;
  playVideoLabel: string;
  inviteCtaLabel: string;
  browseSermonsLabel: string;
  neutralPlaceholderLabel?: string;
}

export function HomeHero({
  type,
  greeting,
  heading,
  tagline,
  posterImage,
  posterAlt,
  youtubeId,
  videoTitle,
  playVideoLabel,
  inviteCtaLabel,
  browseSermonsLabel,
  neutralPlaceholderLabel = "Sampul belum tersedia",
}: HomeHeroProps) {
  return (
    <section className="border-b bg-secondary/30 py-10 md:py-16">
      <div className="container grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 lg:col-span-6">
          <p className="text-sm font-medium tracking-wide text-primary">
            {greeting}
          </p>
          <h1 className="font-serif text-heading-1-mobile font-bold text-foreground md:text-heading-1">
            {heading}
          </h1>
          <p className="max-w-reading text-lg leading-relaxed text-foreground/85">
            {tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link href="/undang">
                <span>{inviteCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/ceramah">{browseSermonsLabel}</Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          {type === "video" && youtubeId ? (
            <YouTubeEmbedPlayer
              youtubeId={youtubeId}
              title={videoTitle}
              posterImage={posterImage || undefined}
              playLabel={playVideoLabel}
              priority
              className="rounded-xl shadow-card"
            />
          ) : posterImage ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border bg-brand-900 shadow-card">
              <Image
                src={posterImage}
                alt={posterAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ) : (
            <NeutralCoverPlaceholder
              label={neutralPlaceholderLabel}
              className="aspect-video w-full rounded-xl shadow-card"
            />
          )}
        </div>
      </div>
    </section>
  );
}
