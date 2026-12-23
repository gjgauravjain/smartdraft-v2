"use client";

import { useState } from "react";
import { PlayerEligibilityRowType } from "@/app/api/type/player-profile";
import { useDeleteEligibility } from "@/app/api/react-query/player-profile";
import { ConfirmDangerDialog } from "@/components/common/ConfirmDangerDialog";
import { Button } from "@/components/ui/button";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { OverviewSectionCard } from "./OverviewSectionCard";
import { EligibilityFormDialog } from "./EligibilityFormDialog";

type EligibilitySectionProps = {
  orgId: string;
  playerId: string;
  rows: PlayerEligibilityRowType[];
  isLoading: boolean;
  canChange: boolean;
};

export const EligibilitySection = ({
  orgId,
  playerId,
  rows,
  isLoading,
  canChange,
}: EligibilitySectionProps) => {
  const deleteEligibility = useDeleteEligibility(orgId, playerId);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<PlayerEligibilityRowType | null>(null);
  const [deleting, setDeleting] = useState<PlayerEligibilityRowType | null>(null);

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await deleteEligibility.mutateAsync(deleting.id);
      toast.success("Eligibility removed");
      setDeleting(null);
    } catch {
      toast.error("Could not remove this eligibility.");
    }
  };

  return (
    <OverviewSectionCard
      title="Eligibility"
      isLoading={isLoading}
      isEmpty={!isLoading && rows.length === 0}
      emptyLabel="No eligibility on file"
      action={
        canChange && (
          <Button size="sm" variant="outline" onClick={() => setFormOpen(true)}>
            <Plus className="h-3.5 w-3.5" /> Add eligibility
          </Button>
        )
      }
    >
      <div className="flex flex-col">
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex min-h-9 items-center gap-2 border-b border-border py-1.5 last:border-0"
          >
            <span className="text-[13px] font-semibold text-foreground">
              {row.label}
            </span>
            {row.teamShortName && (
              <span className="text-[12.5px] text-muted-foreground">
                {row.teamShortName}
              </span>
            )}
            <span className="flex-1" />
            {canChange && (
              <div className="flex gap-0.5">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => setEditing(row)}
                >
                  <Pencil className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6 text-destructive"
                  onClick={() => setDeleting(row)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      <EligibilityFormDialog
        orgId={orgId}
        playerId={playerId}
        open={formOpen || !!editing}
        row={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
      />

      <ConfirmDangerDialog
        open={!!deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Remove eligibility"
        description="This eligibility entry will be removed permanently."
        isLoading={deleteEligibility.isPending}
        onConfirm={handleDelete}
      />
    </OverviewSectionCard>
  );
};
