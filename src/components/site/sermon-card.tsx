import Link from "next/link";
import { ArrowRight, FileText, Headphones, Play } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SermonThumbnail } from "@/components/site/sermon-thumbnail";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PublicSermon } from "@/lib/queries";
import { formatDateId } from "@/lib/utils";

export async function SermonCard({ sermon }: { sermon: PublicSermon }) {
  const tCommon = await getTranslations("common");

  return (
    <Card className="flex flex-col overflow-hidden">
      <Link
        href={`/ceramah/${sermon.slug}`}
        className="group relative block aspect-video w-full overflow-hidden bg-brand-900"
      >
        <SermonThumbnail
          youtubeId={sermon.youtubeId}
          title={sermon.title}
          audioFallbackLabel={tCommon("audioFormat")}
          videoFallbackLabel={tCommon("videoFormat")}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>

      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary">{sermon.category.name}</Badge>
          {sermon.youtubeId ? (
            <Badge variant="outline">
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>{tCommon("videoFormat")}</span>
            </Badge>
          ) : null}
          {sermon.audioPath ? (
            <Badge variant="outline">
              <Headphones className="h-3 w-3" aria-hidden="true" />
              <span>{tCommon("audioFormat")}</span>
            </Badge>
          ) : null}
          {sermon.materialPath ? (
            <Badge variant="outline">
              <FileText className="h-3 w-3" aria-hidden="true" />
              <span>{tCommon("pdfAvailable")}</span>
            </Badge>
          ) : null}
        </div>
        <CardTitle>
          <Link href={`/ceramah/${sermon.slug}`} className="hover:text-primary">
            {sermon.title}
          </Link>
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          {formatDateId(sermon.publishedAt)}
        </p>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="line-clamp-3 text-sm text-foreground/85">
          {sermon.description}
        </p>
      </CardContent>

      <CardFooter>
        <Link
          href={`/ceramah/${sermon.slug}`}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <span>
            {sermon.youtubeId ? tCommon("watchVideo") : tCommon("listenAudio")}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}
