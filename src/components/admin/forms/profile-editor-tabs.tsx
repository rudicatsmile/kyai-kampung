"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { ProfileBiographyTab } from "@/components/admin/forms/profile-biography-tab";
import { ProfileTimelineTab } from "@/components/admin/forms/profile-timeline-tab";
import { ProfileValuesTab } from "@/components/admin/forms/profile-values-tab";
import { ProfileVisionMissionTab } from "@/components/admin/forms/profile-vision-mission-tab";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PublicProfileData } from "@/lib/queries";

export function ProfileEditorTabs({
  initialData,
}: {
  initialData: PublicProfileData;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">Profil Kyai Kampung</h1>
          <p className="text-sm text-muted-foreground">
            Kelola isi kelima bagian yang tampil di halaman publik /profil.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/profil" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Lihat Halaman Profil</span>
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="biography" className="space-y-4">
        <div className="overflow-x-auto pb-1">
          <TabsList className="h-auto flex-wrap justify-start gap-1">
            <TabsTrigger value="biography">1. Biografi Singkat</TabsTrigger>
            <TabsTrigger value="journey">2. Perjalanan Dakwah</TabsTrigger>
            <TabsTrigger value="education">3. Riwayat Pendidikan</TabsTrigger>
            <TabsTrigger value="vision-mission">4. Visi dan Misi</TabsTrigger>
            <TabsTrigger value="values">5. Nilai-Nilai Utama</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="biography">
          <ProfileBiographyTab initialData={initialData} />
        </TabsContent>

        <TabsContent value="journey">
          <ProfileTimelineTab
            type="JOURNEY"
            title="Perjalanan Dakwah"
            description="Daftar linimasa perjalanan dakwah. Gunakan tombol panah untuk mengatur urutan."
            addButtonLabel="Tambah Perjalanan"
            saveButtonLabel="Simpan Perjalanan Dakwah"
            emptyLabel="Belum ada catatan perjalanan dakwah."
            initialItems={initialData.perjalananDakwah}
          />
        </TabsContent>

        <TabsContent value="education">
          <ProfileTimelineTab
            type="EDUCATION"
            title="Riwayat Pendidikan"
            description="Daftar linimasa pendidikan. Gunakan tombol panah untuk mengatur urutan."
            addButtonLabel="Tambah Pendidikan"
            saveButtonLabel="Simpan Riwayat Pendidikan"
            emptyLabel="Belum ada catatan riwayat pendidikan."
            initialItems={initialData.pendidikan}
          />
        </TabsContent>

        <TabsContent value="vision-mission">
          <ProfileVisionMissionTab initialData={initialData} />
        </TabsContent>

        <TabsContent value="values">
          <ProfileValuesTab initialItems={initialData.nilaiNilai} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
