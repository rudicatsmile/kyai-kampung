"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { SocialLinkFormDialog } from "@/components/admin/forms/social-link-form-dialog";
import { SocialLinkRow } from "@/components/admin/forms/social-link-row";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import {
  deleteSocialLinkAction,
  moveSocialLinkAction,
  toggleSocialLinkActiveAction,
} from "@/lib/actions/admin-site-settings";
import type { PublicSocialLink } from "@/lib/queries";

export function SocialLinksTab({
  initialLinks,
}: {
  initialLinks: PublicSocialLink[];
}) {
  const router = useRouter();
  const { toast } = useToast();

  const [links, setLinks] = React.useState(initialLinks);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<PublicSocialLink | null>(null);
  const [targetDelete, setTargetDelete] = React.useState<PublicSocialLink | null>(null);
  const [busyId, setBusyId] = React.useState<number | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    setLinks(initialLinks);
  }, [initialLinks]);

  function openCreateDialog() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEditDialog(item: PublicSocialLink) {
    setEditing(item);
    setDialogOpen(true);
  }

  async function handleToggleActive(item: PublicSocialLink, nextActive: boolean) {
    setBusyId(item.id);
    const result = await toggleSocialLinkActiveAction(item.id, nextActive);
    setBusyId(null);

    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal mengubah status tampil",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: nextActive ? "Akun ditampilkan di publik" : "Akun disembunyikan dari publik",
    });
    router.refresh();
  }

  async function handleMove(id: number, direction: "up" | "down") {
    setBusyId(id);
    const result = await moveSocialLinkAction(id, direction);
    setBusyId(null);

    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal mengubah urutan",
        description: result.error,
      });
      return;
    }

    router.refresh();
  }

  async function handleConfirmDelete() {
    if (!targetDelete) return;
    setIsDeleting(true);
    const result = await deleteSocialLinkAction(targetDelete.id);
    setIsDeleting(false);

    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menghapus akun media sosial",
        description: result.error,
      });
      setTargetDelete(null);
      return;
    }

    toast({
      variant: "success",
      title: "Akun media sosial dihapus",
    });
    setTargetDelete(null);
    router.refresh();
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <CardTitle>Media Sosial Resmi</CardTitle>
          <CardDescription>
            Kelola tautan media sosial yang tampil pada footer, halaman /kontak, Beranda, dan schema SEO.
          </CardDescription>
        </div>
        <Button type="button" onClick={openCreateDialog}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Akun</span>
        </Button>
      </CardHeader>

      <CardContent>
        {links.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-secondary/20 p-8 text-center text-sm text-muted-foreground">
            Belum ada akun media sosial resmi yang ditambahkan.
          </div>
        ) : (
          <div className="space-y-3">
            {links.map((item, index) => (
              <SocialLinkRow
                key={item.id}
                item={item}
                isFirst={index === 0}
                isLast={index === links.length - 1}
                isBusy={busyId === item.id}
                isAnyBusy={busyId !== null}
                onToggleActive={handleToggleActive}
                onMove={handleMove}
                onEdit={openEditDialog}
                onDelete={setTargetDelete}
              />
            ))}
          </div>
        )}
      </CardContent>

      <SocialLinkFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        editing={editing}
      />

      <DeleteConfirmDialog
        open={targetDelete !== null}
        onOpenChange={(open) => {
          if (!open) setTargetDelete(null);
        }}
        title="Hapus Akun Media Sosial"
        itemName={targetDelete ? `${targetDelete.name} (${targetDelete.handle})` : ""}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </Card>
  );
}
