"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/admin/data-table";
import { Badge } from "@/components/ui/badge";
import { formatDateTimeWib } from "@/lib/utils";

export interface SubscriberRow {
  id: number;
  email: string;
  createdAt: string;
}

export function SubscribersTable({
  subscribers,
}: {
  subscribers: SubscriberRow[];
}) {
  const columns: ColumnDef<SubscriberRow>[] = [
    {
      accessorKey: "email",
      header: "Alamat Email Subscriber",
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.email}</span>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Tanggal Terdaftar",
      cell: ({ row }) => formatDateTimeWib(row.original.createdAt),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="font-serif text-heading-2 font-bold">
            Subscriber Newsletter
          </h1>
          <Badge variant="outline">Hanya Baca</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Daftar alamat email jamaah yang mendaftar lewat form newsletter di footer.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={subscribers}
        emptyMessage="Belum ada subscriber terdaftar."
      />
    </div>
  );
}
