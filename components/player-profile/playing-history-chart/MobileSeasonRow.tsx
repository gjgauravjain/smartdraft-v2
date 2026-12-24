import { PlayerAvailabilitySeason } from "@/app/api/type/player-profile";
import { SeasonTiles } from "./SeasonTiles";

type MobileSeasonRowProps = {
  season: PlayerAvailabilitySeason;
  crest: string | undefined;
  gridTemplateColumns: string;
  homeColumnCount: number;
  tileSize: number;
};

export const MobileSeasonRow = ({
  season,
  crest,
  gridTemplateColumns,
  homeColumnCount,
  tileSize,
}: MobileSeasonRowProps) => {
  return (
    <div className="flex flex-col gap-1.5 border-b border-border py-2 last:border-0">
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5 truncate text-[12px] font-semibold text-foreground">
          {season.season}
          {crest ? (
            <img
              src={crest}
              alt={season.teamShortName}
              className="h-4 w-4 shrink-0 rounded-full object-contain"
            />
          ) : (
            <span className="truncate text-muted-foreground">
              {season.teamShortName}
            </span>
          )}
        </span>
        <span className="flex shrink-0 items-center gap-1.5 text-[12px] tabular-nums">
          <b className="font-semibold text-foreground">{season.gamesPlayed}</b>
          <span className="text-muted-foreground">{season.pct}%</span>
        </span>
      </div>

      <SeasonTiles
        season={season}
        gridTemplateColumns={gridTemplateColumns}
        homeColumnCount={homeColumnCount}
        tileSize={tileSize}
        rowHeight={tileSize}
        fluid
      />
    </div>
  );
};
