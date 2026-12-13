import {
  DataTable,
  DateCell,
  StatusBadge,
  type Column,
} from "@/components/admin/data-table";
import { listWebsiteContent } from "@/services/content";
import type { WebsiteContent } from "@/types/database";

export default async function AdminContentPage() {
  let rows: WebsiteContent[] = [];

  try {
    rows = await listWebsiteContent();
  } catch {
    // bootstrap
  }

  const columns: Column<WebsiteContent>[] = [
    {
      key: "title",
      header: "Title",
      render: (row) => (
        <div>
          <p className="font-medium">{row.title}</p>
          <p className="text-xs text-[var(--brand-muted)]">{row.slug}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge value={row.status} />,
    },
    {
      key: "updated",
      header: "Updated",
      render: (row) => <DateCell value={row.updated_at} />,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--brand-ink)]">
          Website content
        </h1>
        <p className="mt-2 text-sm text-[var(--brand-muted)]">
          CMS-lite entries used by public pages. Update via API or Supabase.
        </p>
      </div>
      <DataTable columns={columns} rows={rows} empty="No content entries." />
    </div>
  );
}
