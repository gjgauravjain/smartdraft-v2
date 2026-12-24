"use client";

import { useState } from "react";
import { PlayerContractType } from "@/app/api/type/player-profile";
import {
  useDeleteContract,
  useGetPlayerContracts,
} from "@/app/api/react-query/player-profile";
import { useGetTeams } from "@/app/api/react-query/common";
import { ClubCrest } from "@/components/player-profile/ClubCrest";
import { ConfirmDangerDialog } from "@/components/common/ConfirmDangerDialog";
import { ErrorState } from "@/components/common/ErrorState";
import SdTable, { SdColumnDef } from "@/components/common/SdTable";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsMobile } from "@/hooks/use-mobile";
import { formatDate } from "@/lib/utils";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { findTeamCrest, formatContractSeasons } from "../util";
import { ContractFormDialog } from "./ContractFormDialog";
import { MobileContractCard } from "./MobileContractCard";

const formatSigned = (signingDate: string | null): string => {
  if (!signingDate) return "-";
  return formatDate(signingDate, "DD MMM YYYY");
};

type ContractsTabProps = {
  orgId: string;
  playerId: string;
  canChange: boolean;
};

export const ContractsTab = ({ orgId, playerId, canChange }: ContractsTabProps) => {
  const { data: contracts, isLoading, isError, refetch } = useGetPlayerContracts(
    orgId,
    playerId,
  );
  const { data: teams = [] } = useGetTeams();
  const deleteContract = useDeleteContract(orgId, playerId);
  const isMobile = useIsMobile();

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

  const columns: SdColumnDef<PlayerContractType>[] = [
    {
      key: "club",
      label: "Club",
      width: "1.2fr",
      render: (contract) => (
        <span className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
          <ClubCrest
            shortName={contract.teamShortName}
            image={findTeamCrest(teams, contract.teamShortName)}
          />
          {contract.teamShortName}
        </span>
      ),
    },
    {
      key: "seasons",
      label: "Seasons",
      width: "1fr",
      render: (contract) => (
        <span className="text-[13px] font-semibold text-foreground">
          {formatContractSeasons(contract)}
        </span>
      ),
    },
    {
      key: "contractType",
      label: "Contract type",
      width: "1.2fr",
      render: (contract) => (
        <span className="text-[13px] text-foreground">
          {contract.contractTypeDescription}
        </span>
      ),
    },
    {
      key: "signed",
      label: "Signed",
      width: "1fr",
      render: (contract) => (
        <span className="text-[13px] text-foreground">
          {formatSigned(contract.signingDate)}
        </span>
      ),
    },
    {
      key: "endReason",
      label: "End reason",
      width: "1.2fr",
      render: (contract) => (
        <span className="text-[13px] text-muted-foreground">
          {contract.contractEndReasonDescription ?? "-"}
        </span>
      ),
    },
    ...(canChange
      ? [
          {
            key: "actions",
            label: "",
            width: "80px",
            align: "right" as const,
            render: (contract: PlayerContractType) => (
              <div className="flex justify-end gap-1">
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
            ),
          },
        ]
      : []),
  ];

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
    <div className="overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="flex-1" />
        {canChange && (
          <Button size="sm" onClick={() => setFormOpen(true)}>
            <Plus className="h-4 w-4" /> Add contract
          </Button>
        )}
      </div>

      {rows.length === 0 && (
        <p className="py-10 text-center text-[13px] text-muted-foreground">
          No contracts
        </p>
      )}

      {rows.length > 0 && isMobile && (
        <div className="flex flex-col">
          {rows.map((contract) => (
            <MobileContractCard
              key={contract.id}
              contract={contract}
              teams={teams}
              canChange={canChange}
              formatSigned={formatSigned}
              onEdit={() => setEditing(contract)}
              onDelete={() => setDeleting(contract)}
            />
          ))}
        </div>
      )}

      {rows.length > 0 && !isMobile && (
        <SdTable
          data={rows}
          columns={columns}
          rowKey={(contract) => contract.id}
          className="-mx-4 -mb-4 rounded-none rounded-b-xl border-0"
        />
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
};
