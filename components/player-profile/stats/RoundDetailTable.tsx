import { PlayerSeasonRoundDetail, StatPresetField } from "@/app/api/type/player-profile";
import { formatStatValue } from "../util";

type RoundDetailTableProps = {
  rounds: PlayerSeasonRoundDetail[];
  columns: StatPresetField[];
};

export const RoundDetailTable = ({ rounds, columns }: RoundDetailTableProps) => {
  if (!rounds.length) {
    return <p className="text-[12px] text-muted-foreground">No match stats</p>;
  }

  return (
    <table className="w-full text-[11.5px]">
      <thead>
        <tr className="text-left text-muted-foreground">
          <th className="pb-1 pr-3 font-medium">Round</th>
          <th className="pb-1 pr-3 font-medium">Opponent</th>
          <th className="pb-1 pr-3 font-medium">Venue</th>
          {columns.map((field) => (
            <th key={field.fieldName} className="pb-1 pr-3 text-right font-medium">
              {field.shortName}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rounds.map((round) => (
          <tr key={`${round.roundName}-${round.date}`}>
            <td className="py-0.5 pr-3 font-semibold text-foreground">
              {round.roundName}
            </td>
            <td className="py-0.5 pr-3 text-muted-foreground">{round.opponent}</td>
            <td className="py-0.5 pr-3 text-muted-foreground">{round.venue}</td>
            {columns.map((field) => (
              <td key={field.fieldName} className="py-0.5 pr-3 text-right tabular-nums">
                {formatStatValue(round.stats[field.fieldName], field.unit)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
