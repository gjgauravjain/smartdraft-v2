import { PlayerContractType } from "@/app/api/type/player-profile";
import { cn } from "@/lib/utils";
import { OverviewSectionCard } from "./OverviewSectionCard";

type ContractsSectionProps = {
  contracts: PlayerContractType[] | null;
  isLoading: boolean;
  visible: boolean;
};

export function ContractsSection({
  contracts,
  isLoading,
  visible,
}: ContractsSectionProps) {
  if (!visible || contracts === null) return null;

  const rows = contracts.slice(0, 5);

  return (
    <OverviewSectionCard
      title="Contracts"
      isLoading={isLoading}
      isEmpty={!isLoading && rows.length === 0}
      emptyLabel="No contracts"
    >
      <div className="flex flex-col gap-2">
        {rows.map((contract) => (
          <div
            key={contract.id}
            className={cn(
              "rounded-md px-2 py-1.5 text-[12.5px]",
              contract.isCurrent && "bg-primary/5",
            )}
          >
            <p className="font-semibold text-foreground">
              {contract.startSeason}–{contract.endSeason} · {contract.teamShortName}
            </p>
            <p className="text-muted-foreground">
              {contract.contractTypeDescription}
            </p>
          </div>
        ))}
        {contracts.length > 5 && (
          <p className="text-[11.5px] text-muted-foreground">
            {contracts.length - 5} more
          </p>
        )}
      </div>
    </OverviewSectionCard>
  );
}
