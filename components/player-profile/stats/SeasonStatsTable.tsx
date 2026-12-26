import { PlayerSeasonStatRow, StatPresetField } from "@/app/api/type/player-profile";
import { SeasonRow } from "./SeasonRow";

type SeasonStatsTableProps = {
  orgId: string;
  playerId: string;
  seasons: PlayerSeasonStatRow[];
  columns: StatPresetField[];
};

export const SeasonStatsTable = ({
  orgId,
  playerId,
  seasons,
  columns,
}: SeasonStatsTableProps) => {
  if (!seasons.length) {
    return (
      <p className="text-[12.5px] text-muted-foreground">No match stats</p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[12.5px]">
        <thead>
          <tr className="text-left text-muted-foreground">
            <th className="pb-1.5 pr-3 font-medium">Season</th>
            <th className="pb-1.5 pr-3 font-medium">Club</th>
            <th className="pb-1.5 pr-3 text-right font-medium">Games</th>
            {columns.map((field) => (
              <th
                key={field.fieldName}
                title={field.displayName}
                className="pb-1.5 pr-3 text-right font-medium"
              >
                {field.shortName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {seasons.map((season) => (
            <SeasonRow
              key={`${season.season}-${season.teamShortName}`}
              orgId={orgId}
              playerId={playerId}
              season={season}
              columns={columns}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};
