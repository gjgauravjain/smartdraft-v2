import { PlayerContractType } from "@/app/api/type/player-profile";
import { TeamType } from "@/app/api/type/common";
import { Pencil, Trash2 } from "lucide-react";
import { ClubCrest } from "../ClubCrest";
import { findTeamCrest, formatContractSeasons } from "../util";

type MobileContractCardProps = {
  contract: PlayerContractType;
  teams: TeamType[];
  canChange: boolean;
  formatSigned: (signingDate: string | null) => string;
  onEdit: () => void;
  onDelete: () => void;
};

export const MobileContractCard = ({
  contract,
  teams,
  canChange,
  formatSigned,
  onEdit,
  onDelete,
}: MobileContractCardProps) => {
  return (
    <div className="relative border-b border-border py-2.5 last:border-0">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-[14px] font-semibold text-foreground">
          <ClubCrest
            shortName={contract.teamShortName}
            image={findTeamCrest(teams, contract.teamShortName)}
          />
          {contract.teamShortName}
        </span>
        <span className="text-[14px] font-semibold text-foreground">
          {formatContractSeasons(contract)}
        </span>
      </div>

      <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 pr-14 text-[12px] text-muted-foreground">
        <span>{contract.contractTypeDescription}</span>
        <span>Signed {formatSigned(contract.signingDate)}</span>
        {contract.contractEndReasonDescription && (
          <span>{contract.contractEndReasonDescription}</span>
        )}
      </div>

      {canChange && (
        <div className="absolute bottom-2 right-0 flex gap-1">
          <button
            onClick={onEdit}
            className="flex h-7 w-7 items-center justify-center text-foreground"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={onDelete}
            className="flex h-7 w-7 items-center justify-center text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
