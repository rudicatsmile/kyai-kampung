"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/admin/data-table";
import { Badge } from "@/components/ui/badge";
import { formatDateId, formatDateTimeWib } from "@/lib/utils";

export interface InvitationRow {
  id: number;
  name: string;
  contact: string;
  eventDate: string;
  location: string;
  createdAt: string;
}

export function InvitationsTable({
  invitations,
}: {
  invitations: InvitationRow[];
}) {
  const columns: ColumnDef<InvitationRow>[] = [
    {
      accessorKey: "name",
      header: "Nama Pengundang",
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.name}</span>
      ),
    },
    {
      accessorKey: "contact",
      header: "Kontak WhatsApp / Telepon",
    },
    {
      accessorKey: "eventDate",
      header: "Tanggal Acara",
      cell: ({ row }) =>
        formatDateId(`${row.original.eventDate}T09:00:00+07:00`),
    },
    {
      accessorKey: "location",
      header: "Lokasi",
      cell: ({ row }) => (
        <span className="max-w-xs text-sm text-foreground/85">
          {row.original.location}
        </span>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Dikirim Pada",
      cell: ({ row }) => formatDateTimeWib(row.original.createdAt),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="font-serif text-heading-2 font-bold">
            Permintaan Undangan
          </h1>
          <Badge variant="outline">Hanya Baca</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Daftar permintaan undangan ceramah yang dikirim melalui halaman publik /undang.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={invitations}
        emptyMessage="Belum ada permintaan undangan yang masuk."
      />
    </div>
  );
}
