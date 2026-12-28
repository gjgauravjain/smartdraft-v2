"use client";

import { ProjectSummaryRow } from "@/app/api/type/projects";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "./ProjectCard";

type ProjectMobileListProps = {
  currentRow: ProjectSummaryRow | null;
  restRows: ProjectSummaryRow[];
  canManage: boolean;
  hasMore: boolean;
  onShowMore: () => void;
  onOpen: (row: ProjectSummaryRow) => void;
  onListSpots: (row: ProjectSummaryRow) => void;
  onRename: (row: ProjectSummaryRow) => void;
  onDelete: (row: ProjectSummaryRow) => void;
};

const GroupLabel = ({ label }: { label: string }) => (
  <div className="mt-1 px-0.5 text-[10px] font-bold uppercase tracking-[0.4px] text-muted-foreground">
    {label}
  </div>
);

export const ProjectMobileList = ({
  currentRow,
  restRows,
  canManage,
  hasMore,
  onShowMore,
  onOpen,
  onListSpots,
  onRename,
  onDelete,
}: ProjectMobileListProps) => {
  if (!currentRow && !restRows.length) {
    return (
      <div className="flex flex-col items-center gap-1 py-14 text-center text-muted-foreground">
        <p className="text-sm font-semibold">No projects found</p>
        <p className="text-xs">Try a different search or year.</p>
      </div>
    );
  }

  const cardProps = {
    canManage,
    onOpen,
    onListSpots,
    onRename,
    onDelete,
  };

  return (
    <div className="flex flex-col gap-2.5 pb-6">
      {currentRow && (
        <>
          <GroupLabel label="Current project" />
          <ProjectCard row={currentRow} isCurrent {...cardProps} />
        </>
      )}

      {restRows.length > 0 && currentRow && (
        <GroupLabel label="Other projects" />
      )}

      {restRows.map((row) => (
        <ProjectCard key={row.id} row={row} isCurrent={false} {...cardProps} />
      ))}

      {hasMore && (
        <Button variant="outline" onClick={onShowMore} className="mt-1">
          Show 25 more
        </Button>
      )}
    </div>
  );
};
