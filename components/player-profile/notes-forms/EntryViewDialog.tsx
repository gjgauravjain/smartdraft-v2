"use client";

import { useState } from "react";
import { PlayerFormEntryType } from "@/app/api/type/player-profile";
import { useDeleteFormEntry } from "@/app/api/react-query/player-profile";
import { Button } from "@/components/ui/button";
import { ConfirmDangerDialog } from "@/components/common/ConfirmDangerDialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { getTemplateLabel } from "./util";

type EntryViewDialogProps = {
  orgId: string;
  playerId: string;
  entry: PlayerFormEntryType | null;
  canChange: boolean;
  onClose: () => void;
  onEdit: (entry: PlayerFormEntryType) => void;
};

export const EntryViewDialog = ({
  orgId,
  playerId,
  entry,
  canChange,
  onClose,
  onEdit,
}: EntryViewDialogProps) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const deleteEntry = useDeleteFormEntry(orgId, playerId);

  const handleDelete = async () => {
    if (!entry) return;
    try {
      await deleteEntry.mutateAsync(entry.id);
      toast.success("Entry deleted");
      setConfirmOpen(false);
      onClose();
    } catch {
      toast.error("Could not delete this entry.");
    }
  };

  return (
    <>
      <Dialog open={!!entry} onOpenChange={(next) => !next && onClose()}>
        <DialogContent className="w-[480px] max-w-[calc(100vw-2rem)]">
          {entry && (
            <>
              <DialogHeader>
                <DialogTitle>{getTemplateLabel(entry.name)}</DialogTitle>
              </DialogHeader>
              <p className="text-[11.5px] text-muted-foreground">
                {entry.createdAt} · {entry.createdBy}
              </p>
              <div className="flex flex-col gap-2.5 py-2">
                {entry.fields.map((field) => (
                  <div key={field.fieldName}>
                    <p className="text-[10.5px] font-bold uppercase tracking-wide text-muted-foreground">
                      {field.label}
                    </p>
                    <p className="text-[13px] text-foreground">
                      {field.value ?? "-"}
                    </p>
                  </div>
                ))}
              </div>

              {canChange && (
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    className="text-destructive"
                    onClick={() => setConfirmOpen(true)}
                  >
                    Delete
                  </Button>
                  <Button onClick={() => onEdit(entry)}>Edit</Button>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDangerDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete entry"
        description="This entry will be removed permanently."
        isLoading={deleteEntry.isPending}
        onConfirm={handleDelete}
      />
    </>
  );
};
