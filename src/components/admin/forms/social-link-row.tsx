"use client";

import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Pencil,
  Trash2,
} from "lucide-react";
import { SocialIcon } from "@/components/site/social-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { PublicSocialLink } from "@/lib/queries";

interface SocialLinkRowProps {
  item: PublicSocialLink;
  isFirst: boolean;
  isLast: boolean;
  isBusy: boolean;
  isAnyBusy: boolean;
  onToggleActive: (item: PublicSocialLink, nextActive: boolean) => void;
  onMove: (id: number, direction: "up" | "down") => void;
  onEdit: (item: PublicSocialLink) => void;
  onDelete: (item: PublicSocialLink) => void;
}

export function SocialLinkRow({
  item,
  isFirst,
  isLast,
  isBusy,
  isAnyBusy,
  onToggleActive,
  onMove,
  onEdit,
  onDelete,
}: SocialLinkRowProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-background p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border bg-secondary/50 text-primary">
          <SocialIcon name={item.icon} className="h-5 w-5" />
        </div>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-foreground">{item.name}</span>
            <span className="text-sm text-muted-foreground">({item.handle})</span>
            <Badge variant={item.isActive ? "success" : "secondary"}>
              {item.isActive ? "Aktif" : "Disembunyikan"}
            </Badge>
          </div>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full items-center gap-1 truncate text-xs text-primary hover:underline"
          >
            <span className="truncate">{item.url}</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="mr-1 flex items-center gap-2">
          <Switch
            checked={item.isActive}
            disabled={isBusy}
            onCheckedChange={(checked) => onToggleActive(item, checked)}
            aria-label={`Aktifkan ${item.name}`}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`Naikkan urutan ${item.name}`}
          disabled={isFirst || isAnyBusy}
          onClick={() => onMove(item.id, "up")}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`Turunkan urutan ${item.name}`}
          disabled={isLast || isAnyBusy}
          onClick={() => onMove(item.id, "down")}
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isAnyBusy}
          onClick={() => onEdit(item)}
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
          <span>Edit</span>
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          disabled={isAnyBusy}
          onClick={() => onDelete(item)}
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          <span>Hapus</span>
        </Button>
      </div>
    </div>
  );
}
