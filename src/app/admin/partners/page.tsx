import {
  DataTable,
  DateCell,
  StatusBadge,
  type Column,
} from "@/components/admin/data-table";
import { listBrokerPartners } from "@/services/finance-partners";
import type { BrokerPartner } from "@/types/database";

export default async function AdminPartnersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string; search?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page ?? "1") || 1;

  let result = {
    data: [] as BrokerPartner[],
    total: 0,
    page,
    pageSize: 20,
    totalPages: 1,
  };

  try {
    result = await listBrokerPartners({
      page,
      pageSize: 20,
      status: params.status,
      search: params.search,
    });
  } catch {
    // Ignore missing Supabase during local bootstrap.
  }

  const columns: Column<BrokerPartner>[] = [
    {
      key: "company",
      header: "Company",
      render: (row) => (
        <div>
          <p className="font-medium">{row.company_name}</p>
          <p className="text-xs text-[var(--brand-muted)]">{row.email}</p>
        </div>
      ),
    },
    {
      key: "contact",
      header: "Contact",
      render: (row) => row.contact_name,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge value={row.status} />,
    },
    {
      key: "countries",
      header: "Countries",
      render: (row) => row.countries?.join(", ") || "—",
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
          Partners
        </h1>
        <p className="mt-2 text-sm text-[var(--brand-muted)]">
          {result.total} total · page {result.page} of {result.totalPages}
        </p>
      </div>
      <DataTable
        columns={columns}
        rows={result.data}
        empty="No broker partners yet."
      />
    </div>
  );
}
