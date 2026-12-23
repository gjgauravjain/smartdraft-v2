"use client";

import { useState } from "react";
import { PlayerStatsSummaryType } from "@/app/api/type/player-profile";
import { useGetStatsPresets } from "@/app/api/react-query/player-profile";
import { Skeleton } from "@/components/ui/skeleton";
import { CareerStrip } from "./CareerStrip";
import { PlayingHistoryGrid } from "./PlayingHistoryGrid";
import { PresetSelect } from "./PresetSelect";
import { SeasonStatsTable } from "./SeasonStatsTable";

type StatsTabProps = {
  orgId: string;
  playerId: string;
  statsSummary: PlayerStatsSummaryType | null;
  isLoading: boolean;
};

export function StatsTab({
  orgId,
  playerId,
  statsSummary,
  isLoading,
}: StatsTabProps) {
  const presetsQuery = useGetStatsPresets(orgId);
  const [selectedPositionCode, setSelectedPositionCode] = useState<
    string | null
  >(null);

  if (isLoading || !statsSummary) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-20 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  const presets = presetsQuery.data?.presets.length
    ? presetsQuery.data.presets
    : [statsSummary.defaultPreset];
  const activePositionCode =
    selectedPositionCode ??
    presetsQuery.data?.defaultPositionCode ??
    statsSummary.defaultPreset.positionCode;
  const activePreset =
    presets.find((preset) => preset.positionCode === activePositionCode) ??
    statsSummary.defaultPreset;

  return (
    <div className="flex flex-col gap-4">
      <CareerStrip career={statsSummary.career} />

      <div className="rounded-xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[13px] font-bold text-foreground">Seasons</h2>
          <PresetSelect
            presets={presets}
            value={activePositionCode}
            onChange={setSelectedPositionCode}
          />
        </div>
        <SeasonStatsTable
          orgId={orgId}
          playerId={playerId}
          seasons={statsSummary.seasons}
          columns={activePreset.stats}
        />
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        <h2 className="mb-3 text-[13px] font-bold text-foreground">
          Playing history
        </h2>
        <PlayingHistoryGrid availability={statsSummary.availability} />
      </div>
    </div>
  );
}
