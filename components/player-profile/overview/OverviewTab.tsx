"use client";

import { PlayerProfileType, PlayerStatsSummaryType } from "@/app/api/type/player-profile";
import {
  useGetPlayerContracts,
  useGetPlayerEligibilityRows,
  useGetPlayerForms,
  useGetPlayerManager,
  useGetPlayerRankings,
} from "@/app/api/react-query/player-profile";
import { AwardsSection } from "./AwardsSection";
import { ContractsSection } from "./ContractsSection";
import { EligibilitySection } from "./EligibilitySection";
import { LastFiveGamesSection } from "./LastFiveGamesSection";
import { LatestNotesSection } from "./LatestNotesSection";
import { PlayerManagerSection } from "./PlayerManagerSection";
import { PlayingHistorySection } from "./PlayingHistorySection";
import { ReferenceSection } from "./ReferenceSection";
import { TalentOrderSection } from "./TalentOrderSection";

type OverviewTabProps = {
  orgId: string;
  playerId: string;
  profile: PlayerProfileType;
  statsSummary: PlayerStatsSummaryType | null;
  isStatsSummaryLoading: boolean;
  canChangePlayers: boolean;
  canSeeNotesForms: boolean;
  canSeeTalentOrder: boolean;
};

export function OverviewTab({
  orgId,
  playerId,
  profile,
  statsSummary,
  isStatsSummaryLoading,
  canChangePlayers,
  canSeeNotesForms,
  canSeeTalentOrder,
}: OverviewTabProps) {
  const contractsQuery = useGetPlayerContracts(orgId, playerId);
  const managerQuery = useGetPlayerManager(orgId, playerId);
  const eligibilityQuery = useGetPlayerEligibilityRows(orgId, playerId);
  const rankingsQuery = useGetPlayerRankings(orgId, playerId, canSeeTalentOrder);
  const notesQuery = useGetPlayerForms(orgId, playerId, canSeeNotesForms);

  const contractsForbidden =
    contractsQuery.isError &&
    (contractsQuery.error as { response?: { status?: number } })?.response
      ?.status === 403;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="flex flex-col gap-4 lg:col-span-2">
        <PlayingHistorySection
          availability={statsSummary?.availability ?? []}
          isLoading={isStatsSummaryLoading}
        />
        <LastFiveGamesSection
          recentGames={statsSummary?.recentGames ?? []}
          statFields={statsSummary?.defaultPreset.stats ?? []}
          isLoading={isStatsSummaryLoading}
        />
        <LatestNotesSection
          notes={notesQuery.data ?? []}
          isLoading={notesQuery.isLoading}
          visible={canSeeNotesForms}
        />
      </div>

      <div className="flex flex-col gap-4">
        <PlayerManagerSection
          manager={managerQuery.data ?? null}
          isLoading={managerQuery.isLoading}
        />
        <ContractsSection
          contracts={contractsForbidden ? null : contractsQuery.data ?? null}
          isLoading={contractsQuery.isLoading}
          visible={!contractsForbidden}
        />
        <EligibilitySection
          orgId={orgId}
          playerId={playerId}
          rows={eligibilityQuery.data ?? []}
          isLoading={eligibilityQuery.isLoading}
          canChange={canChangePlayers}
        />
        <TalentOrderSection
          rankings={rankingsQuery.data ?? []}
          isLoading={rankingsQuery.isLoading}
          visible={canSeeTalentOrder}
        />
        <AwardsSection awards={profile.awardsSummary} />
        <ReferenceSection externalId={profile.externalId} />
      </div>
    </div>
  );
}
