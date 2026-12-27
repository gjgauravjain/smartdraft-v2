"use client";

import { Pencil, SlidersHorizontal, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectSummaryRow } from "@/app/api/type/projects";

type ProjectRowActionsProps = {
  row: ProjectSummaryRow;
  onListSpots: (row: ProjectSummaryRow) => void;
  onRename: (row: ProjectSummaryRow) => void;
  onDelete: (row: ProjectSummaryRow) => void;
};

const iconButtonClassName = cn(
  "flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors",
  "hover:bg-secondary hover:text-foreground",
);

export const ProjectRowActions = ({
  row,
  onListSpots,
  onRename,
  onDelete,
}: ProjectRowActionsProps) => {
  return (
    <div
      className="inline-flex items-center gap-0.5"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        title="Draft-night list spots"
        aria-label="Draft-night list spots"
        className={iconButtonClassName}
        onClick={() => onListSpots(row)}
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        title="Rename project"
        aria-label="Rename project"
        className={iconButtonClassName}
        onClick={() => onRename(row)}
      >
        <Pencil className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        title="Delete project"
        aria-label="Delete project"
        className={cn(iconButtonClassName, "hover:text-destructive")}
        onClick={() => onDelete(row)}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
