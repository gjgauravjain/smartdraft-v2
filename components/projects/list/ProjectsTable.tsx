"use client";

import { ProjectSummaryRow } from "@/app/api/type/projects";
import SdTable, { SdColumnDef } from "@/components/common/SdTable";
import { Badge } from "@/components/ui/badge";
import { ProjectRowActions } from "./ProjectRowActions";
import { formatProjectCreatedDate } from "./util";

type ProjectsTableProps = {
  currentRow: ProjectSummaryRow | null;
  restRows: ProjectSummaryRow[];
  canManage: boolean;
  onOpen: (row: ProjectSummaryRow) => void;
  onListSpots: (row: ProjectSummaryRow) => void;
  onRename: (row: ProjectSummaryRow) => void;
  onDelete: (row: ProjectSummaryRow) => void;
};

export const ProjectsTable = ({
  currentRow,
  restRows,
  canManage,
  onOpen,
  onListSpots,
  onRename,
  onDelete,
}: ProjectsTableProps) => {
  const isCurrent = (row: ProjectSummaryRow) => row.id === currentRow?.id;

  const groups = [
    ...(currentRow
      ? [{ label: "Current project", rows: [currentRow] }]
      : []),
    ...(restRows.length
      ? [{ label: currentRow ? "Other projects" : "", rows: restRows }]
      : []),
  ];

  const columns: SdColumnDef<ProjectSummaryRow>[] = [
    {
      key: "name",
      label: "Project",
      width: "2.2fr",
      render: (row) => (
        <div className="min-w-0 py-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpen(row)}
              className="truncate text-left text-[13px] font-bold text-foreground hover:text-primary hover:underline"
            >
              {row.name}
            </button>
            {isCurrent(row) && (
              <Badge
                variant="outline"
                className="shrink-0 border-primary/30 bg-primary/10 text-[10px] font-bold text-primary"
              >
                Current
              </Badge>
            )}
          </div>
          {row.description && (
            <div className="truncate text-[11.5px] text-muted-foreground">
              {row.description}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "club",
      label: "Club",
      width: "1.3fr",
      render: (row) =>
        row.club ? (
          <div className="flex items-center gap-1.5">
            {row.club.image ? (
              <img
                src={row.club.image}
                alt={row.club.shortName}
                className="h-5 w-5 shrink-0 rounded-full border border-border"
              />
            ) : (
              <div className="h-5 w-5 shrink-0 rounded-full bg-muted" />
            )}
            <span className="truncate text-[12.5px] font-semibold text-foreground">
              {row.club.shortName}
            </span>
          </div>
        ) : (
          <span className="text-[12.5px] text-muted-foreground">—</span>
        ),
    },
    {
      key: "draftType",
      label: "Draft",
      width: "1.6fr",
      render: (row) => (
        <span className="truncate text-[12.5px] text-muted-foreground">
          {row.draftType.label}
        </span>
      ),
    },
    {
      key: "year",
      label: "Year",
      width: "0.7fr",
      render: (row) => (
        <span className="text-[12.5px] tabular-nums text-muted-foreground">
          {row.year || "—"}
        </span>
      ),
    },
    {
      key: "created",
      label: "Created",
      width: "0.9fr",
      render: (row) => (
        <span className="text-[12.5px] tabular-nums text-muted-foreground">
          {formatProjectCreatedDate(row.created)}
        </span>
      ),
    },
    ...(canManage
      ? [
          {
            key: "actions",
            label: "",
            width: "120px",
            align: "right" as const,
            render: (row: ProjectSummaryRow) => (
              <ProjectRowActions
                row={row}
                onListSpots={onListSpots}
                onRename={onRename}
                onDelete={onDelete}
              />
            ),
          },
        ]
      : []),
  ];

  return (
    <SdTable
      groups={groups}
      columns={columns}
      rowKey={(row) => row.id}
      accentRow={isCurrent}
      onRowClick={onOpen}
      className="h-[calc(100vh-280px)]"
    />
  );
};
