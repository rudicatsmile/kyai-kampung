"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, Plus, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { MarkdownArticle } from "@/components/site/markdown-article";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { saveArticleAction } from "@/lib/actions/admin-articles";
import type { PublicArticle, PublicArticleCategory } from "@/lib/queries";
import {
  articleSchema,
  articleTagSchema,
  type ArticleInput,
} from "@/lib/validations/admin";

export function ArticleForm({
  categories,
  initialData,
}: {
  categories: PublicArticleCategory[];
  initialData?: PublicArticle;
}) {
  const router = useRouter();
  const { toast } = useToast();

  const initialTagNames = React.useMemo(
    () => (initialData ? initialData.tags.map((t) => t.name) : []),
    [initialData]
  );

  const form = useForm<ArticleInput>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      excerpt: initialData?.excerpt ?? "",
      content: initialData?.content ?? "",
      coverPath: initialData?.coverPath ?? "",
      categoryId: initialData?.categoryId ?? categories[0]?.id ?? 1,
      tags: initialTagNames,
      publishedAt: initialData
        ? initialData.publishedAt.slice(0, 10)
        : new Date().toISOString().slice(0, 10),
    },
  });

  const [tagDraft, setTagDraft] = React.useState("");
  const [tagError, setTagError] = React.useState<string | null>(null);

  const currentTags = form.watch("tags");
  const contentPreview = form.watch("content");
  const isSubmitting = form.formState.isSubmitting;

  function addTag() {
    setTagError(null);
    const cleaned = tagDraft.trim().toLowerCase();
    if (!cleaned) return;

    if (currentTags.length >= 5) {
      setTagError("Maksimal 5 tag per artikel.");
      return;
    }

    const parsed = articleTagSchema.safeParse(cleaned);
    if (!parsed.success) {
      setTagError(parsed.error.issues[0]?.message ?? "Tag tidak valid.");
      return;
    }

    if (currentTags.includes(parsed.data)) {
      setTagError("Tag sudah ditambahkan.");
      return;
    }

    form.setValue("tags", [...currentTags, parsed.data], { shouldValidate: true });
    setTagDraft("");
  }

  function removeTag(tagName: string) {
    setTagError(null);
    form.setValue(
      "tags",
      currentTags.filter((t) => t !== tagName),
      { shouldValidate: true }
    );
  }

  async function onSubmit(values: ArticleInput) {
    const result = await saveArticleAction(values, initialData?.id);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan artikel",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: initialData ? "Artikel diperbarui" : "Artikel diterbitkan",
    });
    router.push("/admin/artikel");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="outline" size="sm">
          <Link href="/admin/artikel">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali</span>
          </Link>
        </Button>
        <h1 className="font-serif text-heading-2 font-bold">
          {initialData ? "Ubah Artikel" : "Tulis Artikel Baru"}
        </h1>
      </div>

      <Card className="max-w-4xl">
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul Artikel</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Tiga Adab Bertamu yang Sering Terlupa"
                        disabled={isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="categoryId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kategori Artikel</FormLabel>
                      <Select
                        value={String(field.value)}
                        onValueChange={(val) => field.onChange(Number(val))}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih kategori" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.id} value={String(category.id)}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="publishedAt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tanggal Terbit</FormLabel>
                      <FormControl>
                        <Input type="date" disabled={isSubmitting} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="excerpt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ringkasan Artikel</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={3}
                        placeholder="Ringkasan singkat isi tulisan (20 sampai 300 karakter)"
                        disabled={isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="coverPath"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gambar Sampul (Opsional, JPG/PNG/WebP maks 3 MB)</FormLabel>
                    <FormControl>
                      <FileUploadField
                        kind="image"
                        label="Unggah gambar sampul artikel"
                        value={field.value ?? ""}
                        onChange={field.onChange}
                        helpText="Ukuran maksimal 3 MB."
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-2">
                <FormLabel htmlFor="article-tag-input">
                  Tag Topik (0 sampai 5 tag, huruf kecil, 2-30 karakter)
                </FormLabel>
                <div className="flex flex-wrap gap-2">
                  <Input
                    id="article-tag-input"
                    value={tagDraft}
                    onChange={(e) => {
                      setTagDraft(e.target.value);
                      setTagError(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    placeholder="Ketik tag lalu tekan Tambah (mis. adab)"
                    disabled={isSubmitting || currentTags.length >= 5}
                    className="max-w-sm"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addTag}
                    disabled={isSubmitting || currentTags.length >= 5}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Tambah Tag</span>
                  </Button>
                </div>
                {tagError ? (
                  <p role="alert" aria-live="polite" className="text-sm text-destructive">
                    {tagError}
                  </p>
                ) : null}
                {currentTags.length > 0 ? (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {currentTags.map((tagName) => (
                      <Badge key={tagName} variant="secondary" className="gap-1.5 py-1 pl-2.5 pr-1">
                        <span>#{tagName}</span>
                        <button
                          type="button"
                          onClick={() => removeTag(tagName)}
                          aria-label={`Hapus tag ${tagName}`}
                          className="inline-flex h-5 w-5 items-center justify-center rounded-sm hover:bg-background"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </div>

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Isi Artikel (Markdown)</FormLabel>
                    <Tabs defaultValue="write">
                      <TabsList>
                        <TabsTrigger value="write">Tulis Markdown</TabsTrigger>
                        <TabsTrigger value="preview">Pratinjau</TabsTrigger>
                      </TabsList>
                      <TabsContent value="write">
                        <FormControl>
                          <Textarea
                            rows={12}
                            placeholder="Tulis isi artikel dalam format Markdown (minimal 100 karakter)..."
                            disabled={isSubmitting}
                            {...field}
                          />
                        </FormControl>
                      </TabsContent>
                      <TabsContent value="preview">
                        <div className="min-h-60 rounded-md border bg-background p-5">
                          {contentPreview.trim() ? (
                            <MarkdownArticle content={contentPreview} />
                          ) : (
                            <p className="text-sm text-muted-foreground">
                              Belum ada isi artikel untuk dipratinjau.
                            </p>
                          )}
                        </div>
                      </TabsContent>
                    </Tabs>
                    <FormDescription>
                      Artikel yang disimpan langsung terbit di halaman publik.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-wrap gap-3 pt-2">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    "Simpan Artikel"
                  )}
                </Button>
                <Button asChild type="button" variant="outline" disabled={isSubmitting}>
                  <Link href="/admin/artikel">Batal</Link>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
