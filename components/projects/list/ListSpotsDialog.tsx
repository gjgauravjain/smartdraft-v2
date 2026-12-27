"use client";

import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ListSpotsGrid } from "@/components/transactions/list-spots/ListSpotsGrid";
import { useIsMobile } from "@/hooks/use-mobile";
import { ListSpotLimits, ProjectSummaryRow } from "@/app/api/type/projects";
import { useListSpotsDialog } from "./useListSpotsDialog";

type ListSpotsDialogProps = {
  project: ProjectSummaryRow | null;
  limits: ListSpotLimits;
  canSave: boolean;
  onClose: () => void;
};

export const ListSpotsDialog = ({
  project,
  limits,
  canSave,
  onClose,
}: ListSpotsDialogProps) => {
  const isMobile = useIsMobile();
  const open = !!project;
  const {
    grid,
    teamsById,
    spotsLoading,
    isSaving,
    hasChanges,
    error,
    handleSpotChange,
    handleClose,
    handleSave,
  } = useListSpotsDialog({ project, limits, onClose });

  const title = "Draft-night list spots";
  const subtitle = project?.name;

  const body = (
    <>
      {error && (
        <div className="mb-3.5 rounded-[8px] bg-destructive/10 px-3 py-2.5 text-[12.5px] font-medium text-destructive">
          {error}
        </div>
      )}
      <ListSpotsGrid
        grid={grid}
        teamsById={teamsById}
        isLoading={spotsLoading}
        onChange={handleSpotChange}
        min={limits.min}
        max={limits.max}
      />
    </>
  );

  const footer = canSave ? (
    <>
      <Button
        type="button"
        variant="outline"
        disabled={isSaving}
        onClick={handleClose}
      >
        Cancel
      </Button>
      <Button
        type="button"
        isLoading={isSaving}
        disabled={!hasChanges}
        onClick={handleSave}
      >
        Save
      </Button>
    </>
  ) : (
    <Button type="button" variant="outline" onClick={handleClose}>
      Close
    </Button>
  );

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={(next) => !next && handleClose()}>
        <SheetContent
          side="bottom"
          className="flex h-[85dvh] flex-col gap-0 border-border bg-card p-0 [&>button]:hidden"
        >
          <SheetTitle className="sr-only">{title}</SheetTitle>
          <div className="flex shrink-0 items-center gap-2.5 border-b border-border px-4 py-3">
            <div className="min-w-0 flex-1">
              <h2 className="text-[17px] font-bold text-foreground">{title}</h2>
              {subtitle && (
                <p className="truncate text-[12.5px] text-muted-foreground">
                  {subtitle}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4">{body}</div>
          <div className="flex shrink-0 gap-2.5 border-t border-border bg-card px-4 pb-[26px] pt-3 [&>button]:flex-1">
            {footer}
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && handleClose()}>
      <DialogContent className="w-[680px] max-w-[calc(100vw-2rem)] gap-0 overflow-hidden rounded-[14px] border-border bg-card p-0 [&>button]:hidden">
        <div className="flex items-start gap-3 border-b border-border px-[22px] pb-4 pt-5">
          <div className="min-w-0 flex-1">
            <DialogTitle className="text-[17px] font-bold text-foreground">
              {title}
            </DialogTitle>
            {subtitle && (
              <DialogDescription className="mt-1 truncate text-xs text-muted-foreground">
                {subtitle}
              </DialogDescription>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground"
            aria-label="Close"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto px-[22px] py-5">
          {body}
        </div>

        <div className="flex justify-end gap-2.5 border-t border-border bg-secondary px-[22px] py-3.5 dark:bg-muted">
          {footer}
        </div>
      </DialogContent>
    </Dialog>
  );
};
