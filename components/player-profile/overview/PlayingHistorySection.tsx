import { PlayerAvailabilitySeason } from "@/app/api/type/player-profile";
import { PlayingHistoryChart } from "../playing-history-chart/PlayingHistoryChart";
import { OverviewSectionCard } from "./OverviewSectionCard";

type PlayingHistorySectionProps = {
  availability: PlayerAvailabilitySeason[];
  isLoading: boolean;
  onViewAllSeasons: () => void;
};

export const PlayingHistorySection = ({
  availability,
  isLoading,
  onViewAllSeasons,
}: PlayingHistorySectionProps) => {
  const seasons = availability.slice(0, 5);

  return (
    <OverviewSectionCard
      title="Playing history"
      isLoading={isLoading}
      isEmpty={!isLoading && seasons.length === 0}
      emptyLabel="No match stats"
      action={
        <button
          type="button"
          onClick={onViewAllSeasons}
          className="text-[12px] font-semibold text-primary hover:underline"
        >
          All seasons
        </button>
      }
    >
      <PlayingHistoryChart availability={seasons} />
    </OverviewSectionCard>
  );
};
