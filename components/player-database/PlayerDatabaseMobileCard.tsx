import {
  PlayerDatabaseOptions,
  PlayerDatabaseRow,
} from "@/app/api/type/player-database";
import { TeamType } from "@/app/api/type/common";
import { findTeamCrest } from "@/components/player-profile/util";
import { ClubCrest } from "@/components/player-profile/ClubCrest";
import { routeUrl } from "@/lib/route-url";
import { useRouter } from "next/navigation";
import { EligibilityCell } from "./EligibilityCell";
import { PlayerRowMenu } from "./PlayerRowMenu";
import { PositionCell } from "./PositionCell";

type PlayerDatabaseMobileCardProps = {
  row: PlayerDatabaseRow;
  options: PlayerDatabaseOptions;
  teams: TeamType[];
  canChange: boolean;
  onPositionChange: (
    row: PlayerDatabaseRow,
    field: "position" | "secondary_position",
    value: string,
  ) => Promise<boolean>;
  onDelete: (row: PlayerDatabaseRow) => void;
};

export const PlayerDatabaseMobileCard = ({
  row,
  options,
  teams,
  canChange,
  onPositionChange,
  onDelete,
}: PlayerDatabaseMobileCardProps) => {
  const router = useRouter();
  const goToProfile = () =>
    router.push(`${routeUrl.playerProfile}?playerId=${row.id}`);

  return (
    <div className="flex flex-col gap-2 border-b border-border px-4 py-3">
      <div className="flex items-start justify-between gap-2">
        <button
          onClick={goToProfile}
          className="flex items-center gap-2 text-left text-[14px] font-semibold text-foreground"
        >
          {row.currentClub && (
            <ClubCrest
              shortName={row.currentClub.shortName}
              image={findTeamCrest(teams, row.currentClub.shortName)}
              size={18}
            />
          )}
          {row.displayName}
        </button>
        <PlayerRowMenu
          row={row}
          canChange={canChange}
          onViewProfile={goToProfile}
          onEdit={(target) =>
            router.push(`${routeUrl.playerDatabaseEdit}?playerId=${target.id}`)
          }
          onDelete={onDelete}
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-muted-foreground">
        {row.age && <span>{row.age}yo</span>}
        {row.height && <span>{row.height}cm</span>}
        {row.contractEndSeason && <span>Ends {row.contractEndSeason}</span>}
        {row.currentClub && <span>{row.currentClub.shortName}</span>}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <PositionCell
          row={row}
          field="position"
          options={options}
          canChange={canChange}
          onChange={onPositionChange}
        />
        <PositionCell
          row={row}
          field="secondary_position"
          options={options}
          canChange={canChange}
          onChange={onPositionChange}
        />
      </div>

      <EligibilityCell row={row} />
    </div>
  );
};
