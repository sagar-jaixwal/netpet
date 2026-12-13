import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export type Column<T> = {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
};

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  empty = "No records found.",
}: {
  columns: Column<T>[];
  rows: T[];
  empty?: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--brand-line)] bg-white px-6 py-16 text-center text-sm text-[var(--brand-muted)]">
        {empty}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--brand-line)] bg-white">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key}>{column.header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              {columns.map((column) => (
                <TableCell key={column.key}>{column.render(row)}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function StatusBadge({ value }: { value: string }) {
  return (
    <Badge variant="secondary" className="capitalize">
      {value.replaceAll("_", " ")}
    </Badge>
  );
}

export function DateCell({ value }: { value: string }) {
  return <span className="text-sm text-[var(--brand-muted)]">{formatDate(value)}</span>;
}
