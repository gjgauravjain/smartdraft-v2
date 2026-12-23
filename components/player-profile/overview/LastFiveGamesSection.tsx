import { PlayerRecentGame, StatPresetField } from "@/app/api/type/player-profile";
import { formatStatValue } from "../util";
import { OverviewSectionCard } from "./OverviewSectionCard";

type LastFiveGamesSectionProps = {
  recentGames: PlayerRecentGame[];
  statFields: StatPresetField[];
  isLoading: boolean;
};

export function LastFiveGamesSection({
  recentGames,
  statFields,
  isLoading,
}: LastFiveGamesSectionProps) {
  const columns = statFields.slice(0, 6);

  return (
    <OverviewSectionCard
      title="Last five games"
      isLoading={isLoading}
      isEmpty={!isLoading && recentGames.length === 0}
      emptyLabel="No match stats"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="pb-1.5 pr-3 font-medium">Round</th>
              <th className="pb-1.5 pr-3 font-medium">Opponent</th>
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
            {recentGames.map((game) => (
              <tr key={`${game.roundName}-${game.opponent}`}>
                <td className="py-1 pr-3 font-semibold text-foreground">
                  {game.roundName}
                </td>
                <td className="py-1 pr-3 text-muted-foreground">
                  {game.opponent}
                </td>
                {columns.map((field) => (
                  <td key={field.fieldName} className="py-1 pr-3 text-right tabular-nums">
                    {formatStatValue(game.stats[field.fieldName], field.unit)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </OverviewSectionCard>
  );
}
