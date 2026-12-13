import Link from "next/link";

import {
  DataTable,
  DateCell,
  StatusBadge,
  type Column,
} from "@/components/admin/data-table";
import { listContactEnquiries } from "@/services/contact";
import { listFinancePartnerEnquiries } from "@/services/finance-partners";
import type {
  ContactEnquiry,
  FinancePartnerEnquiry,
} from "@/types/database";

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    status?: string;
    search?: string;
    type?: string;
  }>;
}) {
  const params = await searchParams;
  const type = params.type === "finance" ? "finance" : "contact";
  const page = Number(params.page ?? "1") || 1;

  if (type === "finance") {
    let result = {
      data: [] as FinancePartnerEnquiry[],
      total: 0,
      page,
      pageSize: 20,
      totalPages: 1,
    };

    try {
      result = await listFinancePartnerEnquiries({
        page,
        pageSize: 20,
        status: params.status,
        search: params.search,
      });
    } catch {
      // bootstrap
    }

    const columns: Column<FinancePartnerEnquiry>[] = [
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
        key: "type",
        header: "Type",
        render: (row) => <StatusBadge value={row.partnership_type} />,
      },
      {
        key: "status",
        header: "Status",
        render: (row) => <StatusBadge value={row.status} />,
      },
      {
        key: "created",
        header: "Created",
        render: (row) => <DateCell value={row.created_at} />,
      },
    ];

    return (
      <EnquiryShell type={type} total={result.total} page={result.page} totalPages={result.totalPages}>
        <DataTable columns={columns} rows={result.data} empty="No partner enquiries." />
      </EnquiryShell>
    );
  }

  let result = {
    data: [] as ContactEnquiry[],
    total: 0,
    page,
    pageSize: 20,
    totalPages: 1,
  };

  try {
    result = await listContactEnquiries({
      page,
      pageSize: 20,
      status: params.status,
      search: params.search,
    });
  } catch {
    // bootstrap
  }

  const columns: Column<ContactEnquiry>[] = [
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
      key: "subject",
      header: "Subject",
      render: (row) => row.subject,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge value={row.status} />,
    },
    {
      key: "created",
      header: "Created",
      render: (row) => <DateCell value={row.created_at} />,
    },
  ];

  return (
    <EnquiryShell type={type} total={result.total} page={result.page} totalPages={result.totalPages}>
      <DataTable columns={columns} rows={result.data} empty="No contact enquiries." />
    </EnquiryShell>
  );
}

function EnquiryShell({
  type,
  total,
  page,
  totalPages,
  children,
}: {
  type: string;
  total: number;
  page: number;
  totalPages: number;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--brand-ink)]">
            Enquiries
          </h1>
          <p className="mt-2 text-sm text-[var(--brand-muted)]">
            {total} total · page {page} of {totalPages}
          </p>
        </div>
        <div className="flex gap-2 text-sm">
          <Link
            href="/admin/enquiries"
            className={
              type === "contact"
                ? "font-medium text-[var(--brand-ink)]"
                : "text-[var(--brand-muted)]"
            }
          >
            Contact
          </Link>
          <span className="text-[var(--brand-line)]">/</span>
          <Link
            href="/admin/enquiries?type=finance"
            className={
              type === "finance"
                ? "font-medium text-[var(--brand-ink)]"
                : "text-[var(--brand-muted)]"
            }
          >
            Finance partners
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}
