"use client";

import { useState } from "react";
import { PlayerContractType } from "@/app/api/type/player-profile";
import {
  useDeleteContract,
  useGetPlayerContracts,
} from "@/app/api/react-query/player-profile";
import { ConfirmDangerDialog } from "@/components/common/ConfirmDangerDialog";
import { ErrorState } from "@/components/common/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ContractFormDialog } from "./ContractFormDialog";

type ContractsTabProps = {
  orgId: string;
  playerId: string;
  canChange: boolean;
};

export function ContractsTab({ orgId, playerId, canChange }: ContractsTabProps) {
  const { data: contracts, isLoading, isError, refetch } = useGetPlayerContracts(
    orgId,
    playerId,
  );
  const deleteContract = useDeleteContract(orgId, playerId);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<PlayerContractType | null>(null);
  const [deleting, setDeleting] = useState<PlayerContractType | null>(null);

  if (isLoading) {
    return <Skeleton className="h-48 w-full rounded-xl" />;
  }

  if (isError) {
    return <ErrorState message="Could not load this tab." onRetry={refetch} />;
  }

  const rows = contracts ?? [];

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await deleteContract.mutateAsync(deleting.id);
      toast.success("Contract deleted");
      setDeleting(null);
    } catch {
      toast.error("Could not delete this contract.");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-end">
        {canChange && (
          <Button size="sm" onClick={() => setFormOpen(true)}>
            <Plus className="h-4 w-4" /> Add contract
          </Button>
        )}
      </div>

      {rows.length === 0 ? (
        <p className="py-10 text-center text-[13px] text-muted-foreground">
          No contracts
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {rows.map((contract) => (
            <div
              key={contract.id}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-3.5"
            >
              <div>
                <p className="text-[13px] font-semibold text-foreground">
                  {contract.startSeason}–{contract.endSeason} · {contract.teamShortName}
                </p>
                <p className="text-[12px] text-muted-foreground">
                  {contract.contractTypeDescription}
                  {contract.contractEndReasonDescription
                    ? ` · ${contract.contractEndReasonDescription}`
                    : ""}
                </p>
              </div>
              {canChange && (
                <div className="flex gap-1.5">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setEditing(contract)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive"
                    onClick={() => setDeleting(contract)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ContractFormDialog
        orgId={orgId}
        playerId={playerId}
        open={formOpen || !!editing}
        contract={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
      />

      <ConfirmDangerDialog
        open={!!deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete contract"
        description="This contract will be removed permanently."
        isLoading={deleteContract.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
