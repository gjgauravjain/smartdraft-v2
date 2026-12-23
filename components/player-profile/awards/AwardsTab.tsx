"use client";

import { useMemo, useState } from "react";
import { PlayerAccoladeType } from "@/app/api/type/player-profile";
import {
  useDeleteAccolade,
  useGetPlayerAccolades,
} from "@/app/api/react-query/player-profile";
import { ConfirmDangerDialog } from "@/components/common/ConfirmDangerDialog";
import { ErrorState } from "@/components/common/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AccoladeFormDialog } from "./AccoladeFormDialog";

type AwardsTabProps = {
  orgId: string;
  playerId: string;
  canChange: boolean;
};

export function AwardsTab({ orgId, playerId, canChange }: AwardsTabProps) {
  const { data: accolades, isLoading, isError, refetch } = useGetPlayerAccolades(
    orgId,
    playerId,
  );
  const deleteAccolade = useDeleteAccolade(orgId, playerId);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<PlayerAccoladeType | null>(null);
  const [deleting, setDeleting] = useState<PlayerAccoladeType | null>(null);

  const bySeasonDesc = useMemo(
    () => [...(accolades ?? [])].sort((a, b) => b.season.localeCompare(a.season)),
    [accolades],
  );

  if (isLoading) {
    return <Skeleton className="h-48 w-full rounded-xl" />;
  }

  if (isError) {
    return <ErrorState message="Could not load this tab." onRetry={refetch} />;
  }

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await deleteAccolade.mutateAsync(deleting.id);
      toast.success("Award deleted");
      setDeleting(null);
    } catch {
      toast.error("Could not delete this award.");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-end">
        {canChange && (
          <Button size="sm" onClick={() => setFormOpen(true)}>
            <Plus className="h-4 w-4" /> Add award
          </Button>
        )}
      </div>

      {bySeasonDesc.length === 0 ? (
        <p className="py-10 text-center text-[13px] text-muted-foreground">
          No awards
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {bySeasonDesc.map((award) => (
            <div
              key={award.id}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-3.5"
            >
              <div>
                <p className="text-[13px] font-semibold text-foreground">
                  {award.accoladeName}
                </p>
                <p className="text-[12px] text-muted-foreground">
                  {award.season}
                  {award.accoladeCategory ? ` · ${award.accoladeCategory}` : ""}
                </p>
              </div>
              {canChange && (
                <div className="flex gap-1.5">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setEditing(award)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive"
                    onClick={() => setDeleting(award)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <AccoladeFormDialog
        orgId={orgId}
        playerId={playerId}
        open={formOpen || !!editing}
        accolade={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
      />

      <ConfirmDangerDialog
        open={!!deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete award"
        description="This award will be removed permanently."
        isLoading={deleteAccolade.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
