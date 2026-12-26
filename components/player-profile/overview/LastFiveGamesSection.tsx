import { PlayerRecentGame, StatPresetField } from "@/app/api/type/player-profile";
import SdTable, { SdColumnDef } from "@/components/common/SdTable";
import { formatStatValue } from "../util";
import { OverviewSectionCard } from "./OverviewSectionCard";
import { SectionLink } from "./SectionLink";

type LastFiveGamesSectionProps = {
  recentGames: PlayerRecentGame[];
  statFields: StatPresetField[];
  isLoading: boolean;
  onViewAll: () => void;
};

export const LastFiveGamesSection = ({
  recentGames,
  statFields,
  isLoading,
  onViewAll,
}: LastFiveGamesSectionProps) => {
  const statColumns = statFields.slice(0, 6);

  const columns: SdColumnDef<PlayerRecentGame>[] = [
    {
      key: "round",
      label: "Round",
      width: "1.6fr",
      render: (game) => (
        <span className="text-[13px] font-semibold text-foreground">
          {game.roundName}
        </span>
      ),
    },
    {
      key: "opponent",
      label: "Opponent",
      width: "1.6fr",
      render: (game) => (
        <span className="text-[13px] text-muted-foreground">
          {game.opponent}
        </span>
      ),
    },
    ...statColumns.map(
      (field): SdColumnDef<PlayerRecentGame> => ({
        key: field.fieldName,
        label: field.shortName,
        width: "0.8fr",
        align: "right",
        render: (game) => (
          <span className="text-[13px] tabular-nums text-foreground">
            {formatStatValue(game.stats[field.fieldName], field.unit)}
          </span>
        ),
      }),
    ),
  ];

  return (
    <OverviewSectionCard
      title="Last five games"
      isLoading={isLoading}
      isEmpty={!isLoading && recentGames.length === 0}
      emptyLabel="No match stats"
      action={recentGames.length > 0 && <SectionLink label="All stats" onClick={onViewAll} />}
    >
      <SdTable
        data={recentGames}
        columns={columns}
        rowKey={(game) => `${game.roundName}-${game.opponent}`}
        className="-mx-4 -mb-4 rounded-none rounded-b-xl border-0"
      />
    </OverviewSectionCard>
  );
};
