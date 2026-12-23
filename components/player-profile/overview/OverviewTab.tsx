"use client";

import { PlayerProfileType, PlayerStatsSummaryType } from "@/app/api/type/player-profile";
import {
  useGetPlayerContracts,
  useGetPlayerEligibilityRows,
  useGetPlayerForms,
  useGetPlayerRankings,
} from "@/app/api/react-query/player-profile";
import { PlayerProfileTabId } from "../type";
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
  onNavigateTab: (tab: PlayerProfileTabId) => void;
};

export const OverviewTab = ({
  orgId,
  playerId,
  profile,
  statsSummary,
  isStatsSummaryLoading,
  canChangePlayers,
  canSeeNotesForms,
  canSeeTalentOrder,
  onNavigateTab,
}: OverviewTabProps) => {
  const contractsQuery = useGetPlayerContracts(orgId, playerId);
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
          onViewAllSeasons={() => onNavigateTab("stats")}
        />
        <LastFiveGamesSection
          recentGames={statsSummary?.recentGames ?? []}
          statFields={statsSummary?.defaultPreset.stats ?? []}
          isLoading={isStatsSummaryLoading}
          onViewAll={() => onNavigateTab("stats")}
        />
        <LatestNotesSection
          notes={notesQuery.data ?? []}
          isLoading={notesQuery.isLoading}
          visible={canSeeNotesForms}
          onViewAll={() => onNavigateTab("notes_forms")}
        />
      </div>

      <div className="flex flex-col gap-4">
        <PlayerManagerSection manager={profile.currentManagementAllocation} />
        <ContractsSection
          contracts={contractsForbidden ? null : contractsQuery.data ?? null}
          isLoading={contractsQuery.isLoading}
          visible={!contractsForbidden}
          onViewAll={() => onNavigateTab("contracts")}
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
        <AwardsSection
          awards={profile.awardsSummary}
          onViewAll={() => onNavigateTab("awards")}
        />
        <ReferenceSection externalId={profile.externalId} />
      </div>
    </div>
  );
};
