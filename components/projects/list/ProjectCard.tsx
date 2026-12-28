"use client";

import { useState } from "react";
import { MoreVertical, Pencil, SlidersHorizontal, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectSummaryRow } from "@/app/api/type/projects";
import { BottomSheet } from "@/components/common/BottomSheet";
import { formatProjectCreatedDate } from "./util";

type ProjectCardProps = {
  row: ProjectSummaryRow;
  isCurrent: boolean;
  canManage: boolean;
  onOpen: (row: ProjectSummaryRow) => void;
  onListSpots: (row: ProjectSummaryRow) => void;
  onRename: (row: ProjectSummaryRow) => void;
  onDelete: (row: ProjectSummaryRow) => void;
};

export const ProjectCard = ({
  row,
  isCurrent,
  canManage,
  onOpen,
  onListSpots,
  onRename,
  onDelete,
}: ProjectCardProps) => {
  const [sheetOpen, setSheetOpen] = useState(false);

  const subtitle = [row.club?.shortName, row.draftType.label, row.year]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <div
        role="button"
        onClick={() => onOpen(row)}
        className={cn(
          "cursor-pointer rounded-xl border p-3",
          isCurrent
            ? "border-primary bg-primary/[0.06]"
            : "border-border bg-card",
        )}
      >
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-[14px] font-bold text-foreground">
                {row.name}
              </span>
              {isCurrent && (
                <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-px text-[10px] font-bold text-primary">
                  Current
                </span>
              )}
            </div>
            {row.description && (
              <div className="truncate text-[12px] text-muted-foreground">
                {row.description}
              </div>
            )}
          </div>

          {canManage && (
            <button
              type="button"
              aria-label={`Actions for ${row.name}`}
              onClick={(event) => {
                event.stopPropagation();
                setSheetOpen(true);
              }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          )}
        </div>

        {subtitle && (
          <div className="mt-2 flex items-center gap-1.5 text-[12px] text-muted-foreground">
            {row.club?.image && (
              <img
                src={row.club.image}
                alt={row.club.shortName}
                className="h-4 w-4 rounded-full border border-border"
              />
            )}
            <span className="truncate">{subtitle}</span>
            <span className="ml-auto shrink-0 tabular-nums">
              {formatProjectCreatedDate(row.created)}
            </span>
          </div>
        )}
      </div>

      <BottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={row.name}
      >
        <div className="flex flex-col gap-1 px-1 pb-2">
          <button
            type="button"
            onClick={() => {
              setSheetOpen(false);
              onListSpots(row);
            }}
            className="flex h-11 items-center gap-3 rounded-md px-2 text-left text-sm font-semibold text-foreground hover:bg-secondary"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Draft-night list spots
          </button>
          <button
            type="button"
            onClick={() => {
              setSheetOpen(false);
              onRename(row);
            }}
            className="flex h-11 items-center gap-3 rounded-md px-2 text-left text-sm font-semibold text-foreground hover:bg-secondary"
          >
            <Pencil className="h-4 w-4" />
            Rename
          </button>
          <button
            type="button"
            onClick={() => {
              setSheetOpen(false);
              onDelete(row);
            }}
            className="flex h-11 items-center gap-3 rounded-md px-2 text-left text-sm font-semibold text-destructive hover:bg-secondary"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        </div>
      </BottomSheet>
    </>
  );
};
