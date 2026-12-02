"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { SocialIcon } from "@/components/site/social-icon";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import { saveSocialLinkAction } from "@/lib/actions/admin-site-settings";
import type { PublicSocialLink } from "@/lib/queries";
import {
  SOCIAL_ICON_OPTIONS,
  socialLinkSchema,
  type SocialLinkInput,
} from "@/lib/validations/site-settings";

const SOCIAL_TEXT_FIELDS: ReadonlyArray<{
  name: "name" | "handle" | "url";
  label: string;
  placeholder: string;
  type?: "text" | "url";
}> = [
  {
    name: "name",
    label: "Nama Platform",
    placeholder: "Contoh: Instagram, YouTube, Saluran WhatsApp",
  },
  {
    name: "handle",
    label: "Handle / Keterangan Akun",
    placeholder: "Contoh: @kyaikampung.id",
  },
  {
    name: "url",
    label: "URL Lengkap",
    placeholder: "https://instagram.com/kyaikampung.id",
    type: "url",
  },
];

interface SocialLinkFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: PublicSocialLink | null;
}

export function SocialLinkFormDialog({
  open,
  onOpenChange,
  editing,
}: SocialLinkFormDialogProps) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<SocialLinkInput>({
    resolver: zodResolver(socialLinkSchema),
    defaultValues: {
      name: "",
      handle: "",
      url: "",
      icon: "instagram",
      isActive: true,
    },
  });

  React.useEffect(() => {
    if (!open) return;
    if (editing) {
      form.reset({
        name: editing.name,
        handle: editing.handle,
        url: editing.url,
        icon: editing.icon,
        isActive: editing.isActive,
      });
    } else {
      form.reset({
        name: "",
        handle: "",
        url: "",
        icon: "instagram",
        isActive: true,
      });
    }
  }, [open, editing, form]);

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: SocialLinkInput) {
    const result = await saveSocialLinkAction(values, editing?.id);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan media sosial",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: editing
        ? "Akun media sosial diperbarui"
        : "Akun media sosial ditambahkan",
    });
    onOpenChange(false);
    router.refresh();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel="Tutup dialog media sosial">
        <DialogHeader>
          <DialogTitle>
            {editing ? "Edit Media Sosial Resmi" : "Tambah Media Sosial Resmi"}
          </DialogTitle>
          <DialogDescription>
            Tautan aktif akan tampil di footer, halaman /kontak, Beranda, dan schema SEO.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-4">
            <FormField
              control={form.control}
              name="icon"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pilih Ikon Platform</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isSubmitting}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih ikon platform" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {SOCIAL_ICON_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <span className="inline-flex items-center gap-2">
                            <SocialIcon name={option.value} className="h-4 w-4 text-primary" />
                            <span>{option.label}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {SOCIAL_TEXT_FIELDS.map((item) => (
              <FormField
                key={item.name}
                control={form.control}
                name={item.name}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{item.label}</FormLabel>
                    <FormControl>
                      <Input
                        type={item.type ?? "text"}
                        placeholder={item.placeholder}
                        disabled={isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}

            <FormField
              control={form.control}
              name="isActive"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3.5">
                  <div className="space-y-0.5 pr-4">
                    <FormLabel className="text-sm font-medium">
                      Tampilkan di Situs Publik
                    </FormLabel>
                    <FormDescription>
                      Nonaktifkan bila akun ingin disimpan sebagai arsip sementara.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isSubmitting}
                      aria-label="Tampilkan di situs publik"
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
              >
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <span>Simpan</span>
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
