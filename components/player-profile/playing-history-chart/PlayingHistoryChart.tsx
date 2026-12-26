import { PlayerAvailabilitySeason } from "@/app/api/type/player-profile";
import { useGetTeams } from "@/app/api/react-query/common";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useIsMobile } from "@/hooks/use-mobile";
import { findTeamCrest } from "../util";
import { AvailabilityKey } from "./AvailabilityKey";
import { HeaderRow } from "./HeaderRow";
import { MobileSeasonRow } from "./MobileSeasonRow";
import { SeasonLabel } from "./SeasonLabel";
import { SeasonTiles } from "./SeasonTiles";
import {
  countFinalsRounds,
  countHomeRounds,
  getFluidGridTemplateColumns,
  getGridTemplateColumns,
} from "./util";

type PlayingHistoryChartProps = {
  availability: PlayerAvailabilitySeason[];
  tileSize?: number;
};

export const PlayingHistoryChart = ({
  availability,
  tileSize = 16,
}: PlayingHistoryChartProps) => {
  const { data: teams = [] } = useGetTeams();
  const isMobile = useIsMobile();
  const rowHeight = tileSize + 4;

  if (!availability.length) {
    return <p className="text-[12.5px] text-muted-foreground">No match stats</p>;
  }

  const homeColumnCount = Math.max(
    ...availability.map((season) => countHomeRounds(season)),
    0,
  );
  const finalsColumnCount = Math.max(
    ...availability.map((season) => countFinalsRounds(season)),
    0,
  );
  const showFinals = finalsColumnCount > 0;

  if (isMobile) {
    const fluidGridTemplateColumns = getFluidGridTemplateColumns(
      homeColumnCount,
      finalsColumnCount,
    );

    return (
      <TooltipProvider delayDuration={200}>
        <div className="flex flex-col gap-2">
          <HeaderRow
            homeColumnCount={homeColumnCount}
            gridTemplateColumns={fluidGridTemplateColumns}
            showFinals={showFinals}
            rowHeight={16}
          />
          {availability.map((season) => (
            <MobileSeasonRow
              key={`${season.season}-${season.teamShortName}-mobile`}
              season={season}
              crest={findTeamCrest(teams, season.teamShortName)}
              gridTemplateColumns={fluidGridTemplateColumns}
              homeColumnCount={homeColumnCount}
              tileSize={12}
            />
          ))}
          <AvailabilityKey />
        </div>
      </TooltipProvider>
    );
  }

  const gridTemplateColumns = getGridTemplateColumns(
    homeColumnCount,
    finalsColumnCount,
    tileSize,
  );

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex flex-col gap-2.5">
        <div className="flex w-full items-start gap-3">
          <div className="flex w-24 shrink-0 flex-col gap-2.5">
            <div style={{ height: rowHeight }} />
            {availability.map((season) => (
              <SeasonLabel
                key={`${season.season}-${season.teamShortName}-label`}
                season={season}
                crest={findTeamCrest(teams, season.teamShortName)}
                rowHeight={rowHeight}
              />
            ))}
          </div>

          <div className="min-w-0 flex-1 overflow-x-auto">
            <div className="flex w-fit flex-col gap-2.5">
              <HeaderRow
                homeColumnCount={homeColumnCount}
                gridTemplateColumns={gridTemplateColumns}
                showFinals={showFinals}
                rowHeight={rowHeight}
              />
              {availability.map((season) => (
                <SeasonTiles
                  key={`${season.season}-${season.teamShortName}-tiles`}
                  season={season}
                  gridTemplateColumns={gridTemplateColumns}
                  homeColumnCount={homeColumnCount}
                  tileSize={tileSize}
                  rowHeight={rowHeight}
                />
              ))}
            </div>
          </div>

          <div className="flex w-20 shrink-0 flex-col items-end gap-2.5">
            <div style={{ height: rowHeight }} />
            {availability.map((season) => (
              <div
                key={`${season.season}-${season.teamShortName}-stats`}
                style={{ height: rowHeight }}
                className="flex items-center justify-end gap-1.5 text-[12px] tabular-nums"
              >
                <b className="font-semibold text-foreground">
                  {season.gamesPlayed}
                </b>
                <span className="inline-block min-w-10 text-muted-foreground">
                  {season.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <AvailabilityKey />
      </div>
    </TooltipProvider>
  );
};
