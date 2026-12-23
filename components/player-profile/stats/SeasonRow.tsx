"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { PlayerSeasonStatRow, StatPresetField } from "@/app/api/type/player-profile";
import { useGetPlayerStatsSeason } from "@/app/api/react-query/player-profile";
import { Skeleton } from "@/components/ui/skeleton";
import { formatStatValue } from "../util";
import { RoundDetailTable } from "./RoundDetailTable";

type SeasonRowProps = {
  orgId: string;
  playerId: string;
  season: PlayerSeasonStatRow;
  columns: StatPresetField[];
};

export const SeasonRow = ({ orgId, playerId, season, columns }: SeasonRowProps) => {
  const [expanded, setExpanded] = useState(false);
  const seasonDetailQuery = useGetPlayerStatsSeason(
    orgId,
    playerId,
    expanded ? season.season : null,
  );

  return (
    <>
      <tr
        className="cursor-pointer hover:bg-accent/40"
        onClick={() => setExpanded((prev) => !prev)}
      >
        <td className="py-1.5 pr-3">
          <span className="flex items-center gap-1 font-semibold text-foreground">
            {expanded ? (
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
            )}
            {season.season}
          </span>
        </td>
        <td className="py-1.5 pr-3 text-muted-foreground">
          {season.teamShortName}
        </td>
        <td className="py-1.5 pr-3 text-right tabular-nums">
          {season.gamesPlayed}
        </td>
        {columns.map((field) => (
          <td key={field.fieldName} className="py-1.5 pr-3 text-right tabular-nums">
            {formatStatValue(season.averages[field.fieldName], field.unit)}
          </td>
        ))}
      </tr>

      {expanded && (
        <tr>
          <td colSpan={columns.length + 3} className="pb-2 pl-6">
            {seasonDetailQuery.isLoading ? (
              <Skeleton className="h-16 w-full" />
            ) : (
              <RoundDetailTable
                rounds={seasonDetailQuery.data?.rounds ?? []}
                columns={columns}
              />
            )}
          </td>
        </tr>
      )}
    </>
  );
};
