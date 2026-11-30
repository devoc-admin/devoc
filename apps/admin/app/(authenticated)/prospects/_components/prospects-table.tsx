"use client";
import type { Column, SortingState } from "@tanstack/react-table";
import {
  columnSizingFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createSortedRowModel,
  flexRender,
  rowSortingFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ProspectResult } from "../prospects-actions";
import { useProspectsContext } from "../prospects-context";
import { DeleteProspectButton } from "./buttons/delete-prospect-button";
import { EditProspectButton } from "./buttons/edit-prospect-button";
import { GoCrawlDetailsPageButton } from "./buttons/go-crawl-details-page";
import { LaunchCrawlButton } from "./buttons/launch-crawl-button";
import { CrawlStatusCell } from "./cells/crawl-status-cell/crawl-status-cell";
import { DistanceCell } from "./cells/distance-cell/distance-cell";
import { DPOCell } from "./cells/dpo-cell/dpo-cell";
import { EstimatedOpportunityCell } from "./cells/estimated-opportunity-cell/estimated-opportunity-cell";
import { HasAccessibilitySettingsCell } from "./cells/has-accessibility-settings-cell/has-accessibility-settings-cell";
import { InhabitantsNumberCell } from "./cells/inhabitants-number-cell/inhabitants-number-cell";
// ▭ Cells
import { NameCell } from "./cells/name-cell/name-cell";
import { PanneauPocketCell } from "./cells/panneau-pocket-cell/panneau-pocket-cell";
import { ProspecTypeCell } from "./cells/prospect-type-cell/prospect-type-cell";
import { ReferentCell } from "./cells/referent-cell/referent-cell";
import { SiteEditorCell } from "./cells/site-editor-cell/site-editor-cell";
import { YearCell } from "./cells/year-cell/year-cell";

const features = tableFeatures({
  columnSizingFeature,
  columnVisibilityFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
});

const columnHelper = createColumnHelper<typeof features, ProspectResult>();

export function ProspectsTable() {
  const { prospects } = useProspectsContext();
  const table = useProspectsTable();
  if (!prospects) return null;

  return prospects?.length > 0 ? (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TableCell
                key={cell.id}
                style={{
                  maxWidth: cell.column.columnDef.maxSize,
                  minWidth: cell.column.columnDef.minSize || undefined,
                  width:
                    cell.column.getSize() === 0
                      ? undefined
                      : cell.column.getSize(),
                }}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ) : (
    <div>Aucun prospect enregistré.</div>
  );
}

function useProspectsTable() {
  const { filteredProspects } = useProspectsContext();
  const [sorting, setSorting] = useState<SortingState>([]);

  const defaultColumns = columnHelper.columns([
    //🔠 | 👁️ Name
    columnHelper.accessor("name", {
      cell: ({ getValue, row }) => {
        const name = getValue();
        const { website } = row.original;
        return <NameCell name={name} website={website} />;
      },
      header: ({ column }) => <SortableHeader column={column} label="Nom" />,
      maxSize: 400,
      minSize: 200,
      size: 200,
    }),
    // 🟡 | 👁️ Prospect type
    columnHelper.accessor("type", {
      cell: ({ getValue }) => {
        const prospectType = getValue();
        return <ProspecTypeCell prospectType={prospectType} />;
      },
      header: ({ column }) => <SortableHeader column={column} label="Type" />,
    }),
    // 👥 | 👁️ Nombre d'habitants
    columnHelper.accessor("inhabitants", {
      cell: ({ getValue, row }) => {
        if (row.original.type !== "city") return null;
        const value = getValue();
        return <InhabitantsNumberCell n={value} />;
      },
      header: ({ column }) => <SortableHeader column={column} label="Habit." />,
      sortFn: (rowA, rowB) => {
        const a = rowA.original.inhabitants ?? -1;
        const b = rowB.original.inhabitants ?? -1;
        return a - b;
      },
    }),
    // 📏 | 👁️ Distance depuis mon adresse
    columnHelper.accessor("distanceFrom", {
      cell: ({ getValue }) => {
        const value = getValue();
        return <DistanceCell n={value} />;
      },
      header: ({ column }) => <SortableHeader column={column} label="Dist." />,
      sortFn: (rowA, rowB) => {
        const a = rowA.original.distanceFrom ?? Number.POSITIVE_INFINITY;
        const b = rowB.original.distanceFrom ?? Number.POSITIVE_INFINITY;
        return a - b;
      },
    }),
    // 📅 | 👁️ Année de mise en ligne du site
    columnHelper.accessor("siteLaunchYear", {
      cell: ({ getValue }) => {
        const value = getValue();
        return <YearCell n={value} />;
      },
      header: ({ column }) => (
        <SortableHeader column={column} label="Mise en l." />
      ),
      sortFn: (rowA, rowB) => {
        const a = rowA.original.siteLaunchYear ?? Number.POSITIVE_INFINITY;
        const b = rowB.original.siteLaunchYear ?? Number.POSITIVE_INFINITY;
        return a - b;
      },
    }),
    // 🛠️ | 👁️🖊️ Éditeur du site
    columnHelper.accessor("siteEditor", {
      cell: ({ getValue, row }) => (
        <SiteEditorCell
          prospectId={row.original.id}
          url={row.original.siteEditorUrl}
          value={getValue()}
        />
      ),
      header: ({ column }) => (
        <SortableHeader column={column} label="Éditeur" />
      ),
      sortFn: (rowA, rowB) => {
        const a = rowA.original.siteEditor ?? "";
        const b = rowB.original.siteEditor ?? "";
        if (a === b) return 0;
        if (!a) return 1;
        if (!b) return -1;
        return a.localeCompare(b, "fr");
      },
    }),
    // ♿ | 👁️🖊️ Paramètres d'accessibilité (inline editable)
    columnHelper.accessor("hasAccessibilitySettings", {
      cell: ({ getValue, row }) => (
        <HasAccessibilitySettingsCell
          prospectId={row.original.id}
          value={getValue()}
        />
      ),
      header: ({ column }) => (
        <SortableHeader column={column} label="Accessib." />
      ),
      sortFn: (rowA, rowB) => {
        const order = { false: 1, null: 2, true: 0 };
        const a = String(rowA.original.hasAccessibilitySettings) as
          | "true"
          | "false"
          | "null";
        const b = String(rowB.original.hasAccessibilitySettings) as
          | "true"
          | "false"
          | "null";
        return order[a] - order[b];
      },
    }),
    // 📱 | 👁️ PanneauPocket
    columnHelper.accessor("usesPanneauPocket", {
      cell: ({ getValue, row }) => {
        if (row.original.type !== "city") return null;
        const value = getValue();
        return <PanneauPocketCell value={value} />;
      },
      header: ({ column }) => <SortableHeader column={column} label="PP" />,
      sortFn: (rowA, rowB) => {
        const order = { false: 1, null: 2, true: 0 };
        const a = String(rowA.original.usesPanneauPocket) as
          | "true"
          | "false"
          | "null";
        const b = String(rowB.original.usesPanneauPocket) as
          | "true"
          | "false"
          | "null";
        return order[a] - order[b];
      },
    }),
    // 🛡️ | 👁️ DPO
    columnHelper.accessor("hasDpo", {
      cell: ({ getValue }) => {
        const value = getValue();
        return <DPOCell value={value} />;
      },
      header: ({ column }) => <SortableHeader column={column} label="DPO" />,
      sortFn: (rowA, rowB) => {
        const order = { false: 1, null: 2, true: 0 };
        const a = String(rowA.original.hasDpo) as "true" | "false" | "null";
        const b = String(rowB.original.hasDpo) as "true" | "false" | "null";
        return order[a] - order[b];
      },
    }),
    // 🧑‍💼 | 👁️ Référent
    columnHelper.accessor("referentName", {
      cell: ({ row }) => (
        <ReferentCell
          email={row.original.referentEmail}
          linkedin={row.original.referentLinkedin}
          name={row.original.referentName}
          phone={row.original.referentPhone}
        />
      ),
      header: ({ column }) => <SortableHeader column={column} label="Ref." />,
      sortFn: (rowA, rowB) => {
        const a = rowA.original.referentName ?? "";
        const b = rowB.original.referentName ?? "";
        if (a === b) return 0;
        if (!a) return 1;
        if (!b) return -1;
        return a.localeCompare(b, "fr");
      },
    }),
    // 🎯 Estimated opportunity
    columnHelper.accessor("estimatedOpportunity", {
      cell: ({ getValue, row }) => {
        const value = getValue();
        const prospectId = row.original.id;
        return (
          <EstimatedOpportunityCell
            key={prospectId}
            prospectId={prospectId}
            value={value}
          />
        );
      },
      header: ({ column }) => (
        <SortableHeader column={column} label="Urgence" />
      ),
      sortFn: (rowA, rowB) => {
        const order = { medium: 1, strong: 0, weak: 2 };
        const a = rowA.original.estimatedOpportunity ?? "medium";
        const b = rowB.original.estimatedOpportunity ?? "medium";
        return order[a] - order[b];
      },
    }),
    // 🕷️ | 👁️ Crawl status
    columnHelper.accessor("crawlStatus", {
      cell: ({ getValue, row }) => (
        <CrawlStatusCell
          crawlStatus={getValue()}
          website={row.original.website}
        />
      ),
      header: ({ column }) => (
        <SortableHeader column={column} label="Exploration" />
      ),
      sortFn: (rowA, rowB) => {
        const order = {
          cancelled: 4,
          completed: 2,
          failed: 3,
          pending: 1,
          running: 0,
        };
        const a = rowA.original.crawlStatus;
        const b = rowB.original.crawlStatus;
        const aOrder = a ? order[a] : 5;
        const bOrder = b ? order[b] : 5;
        return aOrder - bOrder;
      },
    }),
    // ✏️↩️➡️🗑️ Actions
    columnHelper.display({
      cell: ({ row }) => (
        <div className="flex items-center">
          <EditProspectButton prospect={row.original} />
          <LaunchCrawlButton
            crawlId={row.original.crawlId}
            crawlStatus={row.original.crawlStatus}
            prospectId={row.original.id}
            website={row.original.website}
          />
          <GoCrawlDetailsPageButton crawlId={row.original.crawlId} />
          <DeleteProspectButton prospectId={row.original.id} />
        </div>
      ),
      header: "Actions",
      id: "actions",
    }),
  ]);

  const table = useTable({
    columns: defaultColumns,
    data: filteredProspects ?? [],
    features,
    onSortingChange: setSorting,
    state: { sorting },
  });
  return table;
}

// -------------------------------------------
// 🔃 Sortable header
function SortableHeader<TValue>({
  column,
  label,
}: {
  column: Column<typeof features, ProspectResult, TValue>;
  label: string;
}) {
  return (
    <button
      className="hover:text-foreground flex cursor-pointer items-center gap-x-1"
      onClick={() => column.toggleSorting()}
      type="button"
    >
      {label}
      <SortingIcon direction={column.getIsSorted()} />
    </button>
  );
}

function SortingIcon({ direction }: { direction: false | "asc" | "desc" }) {
  if (direction === "asc") {
    return <ArrowUpIcon size={14} />;
  }
  if (direction === "desc") {
    return <ArrowDownIcon size={14} />;
  }
  return null;
}
