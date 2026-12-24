"use client";

import { useState } from "react";
import { CustomTab } from "@/components/common/CustomTab";
import { ErrorState } from "@/components/common/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useIsMobile } from "@/hooks/use-mobile";
import { Pencil } from "lucide-react";
import { AwardsTab } from "./awards/AwardsTab";
import { ContractsTab } from "./contracts/ContractsTab";
import { EditPlayerDialog } from "./EditPlayerDialog";
import { NotesFormsTab } from "./notes-forms/NotesFormsTab";
import { OverviewTab } from "./overview/OverviewTab";
import { PlayerPicker } from "./PlayerPicker";
import { PlayerProfileHero } from "./PlayerProfileHero";
import { StatsTab } from "./stats/StatsTab";
import { PlayerProfileTabId } from "./type";
import { usePlayerProfileWizard } from "./usePlayerProfileWizard";
import { PLAYER_PROFILE_TABS } from "./util";
import { MobileHeader } from "../common/MobileHeader";

export const PlayerProfile = () => {
  const {
    orgId,
    playerId,
    setPlayerId,
    activeTab,
    setActiveTab,
    profile,
    isProfileLoading,
    notFound,
    loadFailed,
    refetchProfile,
    statsSummary,
    isStatsSummaryLoading,
    showContractsTab,
    canChangePlayers,
    canSeeNotesForms,
    canChangeNotesForms,
    canSeeTalentOrder,
    canChangeListManagement,
  } = usePlayerProfileWizard();
  const isMobile = useIsMobile();
  const [editOpen, setEditOpen] = useState(false);

  const tabOption = PLAYER_PROFILE_TABS.map((tab) => ({
    value: tab.id,
    label: tab.label,
    toHide: tab.id === "contracts" && !showContractsTab,
  }));

  const canEdit = !!profile && canChangePlayers;

  return (
    <div
      className={isMobile ? "flex h-[91vh] flex-col" : "h-[92vh] overflow-auto"}
    >
      {isMobile && (
        <MobileHeader
          title="Player Profile"
          onSearch={() => {}}
          onNotifications={() => {}}
        />
      )}

      <div className={isMobile ? "min-h-0 flex-1 overflow-auto" : undefined}>
        <div className="flex flex-col gap-4 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <PlayerPicker
              orgId={orgId}
              playerId={playerId}
              onSelect={setPlayerId}
            />
            {canEdit && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setEditOpen(true)}
              >
                <Pencil className="h-4 w-4" /> Edit player
              </Button>
            )}
          </div>

          {!playerId && (
            <p className="py-10 text-center text-[13px] text-muted-foreground">
              Choose a player to see their profile.
            </p>
          )}

          {playerId && isProfileLoading && (
            <div className="flex flex-col gap-4">
              <Skeleton className="h-36 w-full rounded-xl" />
              <Skeleton className="h-64 w-full rounded-xl" />
            </div>
          )}

          {playerId && notFound && (
            <div className="py-10 text-center">
              <p className="text-[14px] font-semibold text-foreground">
                Player not found
              </p>
            </div>
          )}

          {playerId && loadFailed && (
            <ErrorState
              message="Could not load this player."
              onRetry={refetchProfile}
            />
          )}

          {playerId && profile && (
            <>
              <PlayerProfileHero
                profile={profile}
                statsSummary={statsSummary}
                isStatsSummaryLoading={isStatsSummaryLoading}
              />

              <Tabs
                value={activeTab}
                onValueChange={(value) =>
                  setActiveTab(value as PlayerProfileTabId)
                }
              >
                <CustomTab
                  tabOption={tabOption}
                  className="w-full justify-start overflow-x-auto"
                />

                <TabsContent value="overview" className="mt-4">
                  <OverviewTab
                    orgId={orgId}
                    playerId={playerId}
                    profile={profile}
                    statsSummary={statsSummary}
                    isStatsSummaryLoading={isStatsSummaryLoading}
                    canChangePlayers={canChangePlayers}
                    canSeeNotesForms={canSeeNotesForms}
                    canSeeTalentOrder={canSeeTalentOrder}
                    onNavigateTab={setActiveTab}
                  />
                </TabsContent>

                <TabsContent value="stats" className="mt-4">
                  <StatsTab
                    orgId={orgId}
                    playerId={playerId}
                    statsSummary={statsSummary}
                    isLoading={isStatsSummaryLoading}
                  />
                </TabsContent>
                <TabsContent value="notes_forms" className="mt-4">
                  <NotesFormsTab
                    orgId={orgId}
                    playerId={playerId}
                    canSee={canSeeNotesForms}
                    canChange={canChangeNotesForms}
                  />
                </TabsContent>
                {showContractsTab && (
                  <TabsContent value="contracts" className="mt-4">
                    <ContractsTab
                      orgId={orgId}
                      playerId={playerId}
                      canChange={canChangeListManagement}
                    />
                  </TabsContent>
                )}
                <TabsContent value="awards" className="mt-4">
                  <AwardsTab
                    orgId={orgId}
                    playerId={playerId}
                    canChange={canChangePlayers}
                  />
                </TabsContent>
              </Tabs>

              <EditPlayerDialog
                orgId={orgId}
                playerId={playerId}
                open={editOpen}
                onClose={() => setEditOpen(false)}
                profile={profile}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
