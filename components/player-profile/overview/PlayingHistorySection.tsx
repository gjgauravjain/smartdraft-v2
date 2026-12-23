import { PlayerAvailabilitySeason } from "@/app/api/type/player-profile";
import { OverviewSectionCard } from "./OverviewSectionCard";

type PlayingHistorySectionProps = {
  availability: PlayerAvailabilitySeason[];
  isLoading: boolean;
};

export function PlayingHistorySection({
  availability,
  isLoading,
}: PlayingHistorySectionProps) {
  const seasons = availability.slice(0, 5);

  return (
    <OverviewSectionCard
      title="Playing history"
      isLoading={isLoading}
      isEmpty={!isLoading && seasons.length === 0}
      emptyLabel="No match stats"
    >
      <div className="flex flex-col gap-2">
        {seasons.map((season) => (
          <div
            key={`${season.season}-${season.teamShortName}`}
            className="flex items-center justify-between text-[12.5px]"
          >
            <span className="font-semibold text-foreground">
              {season.season} · {season.teamShortName}
            </span>
            <span className="tabular-nums text-muted-foreground">
              {season.gamesPlayed} of {season.teamGamesPlayed} ({season.pct}%)
            </span>
          </div>
        ))}
      </div>
    </OverviewSectionCard>
  );
}
