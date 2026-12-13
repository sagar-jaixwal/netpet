import {
  DataTable,
  DateCell,
  StatusBadge,
  type Column,
} from "@/components/admin/data-table";
import { listLeads } from "@/services/leads";
import type { CustomerLead } from "@/types/database";

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string; search?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page ?? "1") || 1;

  let result = {
    data: [] as CustomerLead[],
    total: 0,
    page,
    pageSize: 20,
    totalPages: 1,
  };

  try {
    result = await listLeads({
      page,
      pageSize: 20,
      status: params.status,
      search: params.search,
    });
  } catch {
    // Ignore missing Supabase during local bootstrap.
  }

  const columns: Column<CustomerLead>[] = [
    {
      key: "name",
      header: "Name",
      render: (row) => (
        <div>
          <p className="font-medium">{row.full_name}</p>
          <p className="text-xs text-[var(--brand-muted)]">{row.email}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge value={row.status} />,
    },
    {
      key: "priority",
      header: "Priority",
      render: (row) => <StatusBadge value={row.priority} />,
    },
    {
      key: "source",
      header: "Source",
      render: (row) => row.source,
    },
    {
      key: "created",
      header: "Created",
      render: (row) => <DateCell value={row.created_at} />,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--brand-ink)]">
          Leads
        </h1>
        <p className="mt-2 text-sm text-[var(--brand-muted)]">
          {result.total} total · page {result.page} of {result.totalPages}
        </p>
      </div>
      <DataTable columns={columns} rows={result.data} empty="No leads yet." />
    </div>
  );
}
