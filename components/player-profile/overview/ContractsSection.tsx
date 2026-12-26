"use client";

import { PlayerContractType } from "@/app/api/type/player-profile";
import { useGetTeams } from "@/app/api/react-query/common";
import { cn } from "@/lib/utils";
import { ClubCrest } from "../ClubCrest";
import { findTeamCrest, formatContractSeasons } from "../util";
import { OverviewSectionCard } from "./OverviewSectionCard";
import { SectionLink } from "./SectionLink";

type ContractsSectionProps = {
  contracts: PlayerContractType[] | null;
  isLoading: boolean;
  visible: boolean;
  onViewAll: () => void;
};

export const ContractsSection = ({
  contracts,
  isLoading,
  visible,
  onViewAll,
}: ContractsSectionProps) => {
  const { data: teams = [] } = useGetTeams();

  if (!visible || contracts === null) return null;

  const rows = contracts.slice(-5);
  const moreCount = contracts.length - rows.length;

  return (
    <OverviewSectionCard
      title="Contracts"
      isLoading={isLoading}
      isEmpty={!isLoading && rows.length === 0}
      emptyLabel="No contracts"
      action={
        rows.length > 0 && (
          <SectionLink label="All contracts" onClick={onViewAll} />
        )
      }
    >
      <div className="-mx-2 flex flex-col">
        {moreCount > 0 && (
          <p className="px-2 pb-1.5 text-[11.5px] text-muted-foreground">
            {moreCount} more
          </p>
        )}
        {rows.map((contract) => (
          <div
            key={contract.id}
            className={cn(
              "grid grid-cols-[104px_12px_minmax(0,1fr)] items-center gap-x-3 rounded-md px-2 py-1.5",
              contract.isCurrent && "bg-primary-light",
            )}
          >
            <span className="whitespace-nowrap text-[12.5px] text-foreground">
              {formatContractSeasons(contract)}
            </span>
            <span
              className={cn(
                "h-2 w-2 justify-self-center rounded-full",
                contract.isCurrent ? "bg-primary" : "bg-muted-foreground",
              )}
            />
            <span className="flex min-w-0 flex-wrap items-center gap-2.5">
              <ClubCrest
                shortName={contract.teamShortName}
                image={findTeamCrest(teams, contract.teamShortName)}
                size={18}
              />
              <span className="truncate text-[12.5px] font-semibold text-foreground">
                {contract.teamShortName}
              </span>
              <span className="truncate text-[12.5px] text-muted-foreground">
                {contract.contractTypeDescription}
              </span>
            </span>
          </div>
        ))}
      </div>
    </OverviewSectionCard>
  );
};
