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

export const AwardsTab = ({ orgId, playerId, canChange }: AwardsTabProps) => {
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

  const seasons = useMemo(
    () => [...new Set(bySeasonDesc.map((award) => award.season))],
    [bySeasonDesc],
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
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="flex-1" />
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
        <div>
          {seasons.map((season, index) => (
            <div
              key={season}
              className="grid grid-cols-[48px_12px_minmax(0,1fr)] gap-x-3 pb-4 last:pb-0"
            >
              <div className="pt-px text-[13px] font-semibold text-foreground">
                {season}
              </div>
              <div className="relative">
                <span className="absolute left-1/2 top-[5px] h-2 w-2 -translate-x-1/2 rounded-full bg-muted-foreground" />
                {index < seasons.length - 1 && (
                  <span className="absolute left-1/2 top-0 bottom-[-16px] w-px -translate-x-1/2 bg-border" />
                )}
              </div>
              <div>
                {bySeasonDesc
                  .filter((award) => award.season === season)
                  .map((award) => (
                    <div
                      key={award.id}
                      className="flex items-center gap-2 py-px pb-1.5 last:pb-0"
                    >
                      <div className="flex min-w-0 flex-1 flex-wrap gap-x-2.5 gap-y-0 text-[13px]">
                        <span className="font-semibold text-foreground">
                          {award.accoladeName}
                        </span>
                        {award.accoladeCategory && (
                          <span className="text-muted-foreground">
                            {award.accoladeCategory}
                          </span>
                        )}
                      </div>
                      {canChange && (
                        <div className="flex shrink-0 gap-1">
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
};
