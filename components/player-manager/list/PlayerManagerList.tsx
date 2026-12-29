"use client";

import { MobileHeader } from "@/components/common/MobileHeader";
import { ErrorState } from "@/components/common/ErrorState";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { getErrorMessage } from "@/lib/api-client";
import { useDirectoryList } from "./hook";
import { PlayerManagerHeader } from "./PlayerManagerHeader";
import { PlayerManagerToolbar } from "./PlayerManagerToolbar";
import { FilterChips } from "./FilterChips";
import { AgencyCard } from "./AgencyCard";
import { AgentRow } from "./AgentRow";
import { NoAgentGroup } from "./NoAgentGroup";
import { PlayerTable } from "./PlayerTable";
import { getEmptyStateMessage, getMatchHint } from "./util";
import { AddPlayerDialog } from "../dialogs/AddPlayerDialog";
import { AgencyFormDialog } from "../dialogs/AgencyFormDialog";
import { AgentFormDialog } from "../dialogs/AgentFormDialog";
import { MovePlayerDialog } from "../dialogs/MovePlayerDialog";
import { RemoveFromAgentDialog } from "../dialogs/RemoveFromAgentDialog";
import { MoveSelectedPlayersDialog } from "../dialogs/MoveSelectedPlayersDialog";
import { PlayerRowMenu } from "./PlayerRowMenu";

const PlayerManagerList = () => {
  const {
    directory,
    isLoading,
    isError,
    error,
    refetch,
    canManage,
    viewMode,
    setViewMode,
    isExpanded,
    toggleExpanded,
    expandAll,
    collapseAll,
    sort,
    toggleSort,
    isShowingAll,
    toggleShowAll,
    agentViewRows,
    clubViewGroups,
    searchInput,
    setSearchValue,
    clearSearch,
    hasActiveSearch,
    filtersOpen,
    openFilters,
    closeFilters,
    filterDraft,
    updateFilterDraft,
    applyFilters,
    clearFiltersPanel,
    activeFilterCount,
    filterChips,
    removeFilter,
    clearAll,
    hasActiveFilterOrSearch,
    addDialogTarget,
    openAddPlayerDialog,
    openAddAgentDialog,
    closeAddDialog,
    agentOptions,
    agencyOptions,
    createAgencyDialogOpen,
    openCreateAgencyDialog,
    closeCreateAgencyDialog,
    createAgentDialogOpen,
    createAgentAgencyId,
    openCreateAgentDialog,
    closeCreateAgentDialog,
    selectedPlayersForAgent,
    toggleSelectRow,
    toggleSelectAllForAgent,
    clearSelection,
    movePlayerTarget,
    openMovePlayerDialog,
    closeMovePlayerDialog,
    removeFromAgentTarget,
    openRemoveFromAgentDialog,
    closeRemoveFromAgentDialog,
    moveSelectedTarget,
    openMoveSelectedDialog,
    closeMoveSelectedDialog,
  } = useDirectoryList();

  const isMobile = useIsMobile();

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center bg-muted">
        <p className="text-[13px] text-muted-foreground">Loading…</p>
      </div>
    );
  }

  if (isError || !directory) {
    const status = (error as { response?: { status?: number } })?.response
      ?.status;
    const message =
      status === 403
        ? getErrorMessage(error, "You do not have access to this page.")
        : "The directory could not be loaded.";

    return (
      <div className="flex flex-1 flex-col overflow-hidden bg-muted">
        <ErrorState message={message} onRetry={refetch} />
      </div>
    );
  }

  const noAgentTotal =
    directory.noAgent.listed.count + directory.noAgent.notListed.count;

  const agencyViewEmpty = directory.agencies.length === 0 && noAgentTotal === 0;
  const agentViewEmpty = agentViewRows.length === 0 && noAgentTotal === 0;
  const clubViewEmpty = clubViewGroups.length === 0;

  const handleClearFromEmptyState = () => {
    if (activeFilterCount > 0 && hasActiveSearch) {
      clearAll();
    } else if (activeFilterCount > 0) {
      clearFiltersPanel();
    } else {
      clearSearch();
    }
  };

  const { message: emptyMessage, clearLabel: emptyClearLabel } =
    getEmptyStateMessage(hasActiveSearch, activeFilterCount);

  const emptyMatchState = (
    <div className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
      <p className="text-[12.5px]">{emptyMessage}</p>
      <Button variant="outline" size="sm" onClick={handleClearFromEmptyState}>
        {emptyClearLabel}
      </Button>
    </div>
  );

  const body = (
    <div className="mt-2 mb-5">
      <PlayerManagerToolbar
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onExpandAll={expandAll}
        onCollapseAll={collapseAll}
        searchInput={searchInput}
        onSearchChange={setSearchValue}
        filtersOpen={filtersOpen}
        onOpenFilters={openFilters}
        onCloseFilters={closeFilters}
        activeFilterCount={activeFilterCount}
        filterDraft={filterDraft}
        filterOptions={directory.options}
        onFilterDraftChange={updateFilterDraft}
        onApplyFilters={applyFilters}
        onClearFiltersPanel={clearFiltersPanel}
      />

      <FilterChips
        chips={filterChips}
        onRemove={removeFilter}
        onClearAll={clearAll}
      />

      {viewMode === "agency" &&
        (agencyViewEmpty && hasActiveFilterOrSearch ? (
          emptyMatchState
        ) : (
          <>
            {directory.agencies.length === 0 && !hasActiveFilterOrSearch && (
              <p className="py-10 text-center text-[12.5px] text-muted-foreground">
                No agencies yet.
              </p>
            )}
            {directory.agencies.map((agency) => (
              <AgencyCard
                key={agency.id}
                agency={agency}
                expanded={isExpanded(`agency-${agency.id}`)}
                onToggleExpanded={() => toggleExpanded(`agency-${agency.id}`)}
                isAgentExpanded={(agentId) => isExpanded(`agent-${agentId}`)}
                onToggleAgentExpanded={(agentId) =>
                  toggleExpanded(`agent-${agentId}`)
                }
                sort={sort}
                onToggleSort={toggleSort}
                isShowingAllForAgent={(agentId) =>
                  isShowingAll(`agent-${agentId}`)
                }
                onToggleShowAll={(agentId) => toggleShowAll(`agent-${agentId}`)}
                hasActiveSearch={hasActiveSearch}
                activeFilterCount={activeFilterCount}
                canManage={canManage}
                onAddPlayer={openAddPlayerDialog}
                onAddAgent={() => openCreateAgentDialog(String(agency.id))}
                onMovePlayer={openMovePlayerDialog}
                onRemovePlayer={openRemoveFromAgentDialog}
                selectedPlayersForAgent={selectedPlayersForAgent}
                onToggleSelectRow={toggleSelectRow}
                onToggleSelectAll={toggleSelectAllForAgent}
                onMoveSelected={openMoveSelectedDialog}
                onClearSelection={clearSelection}
              />
            ))}
            <NoAgentGroup
              noAgent={directory.noAgent}
              hasActiveFilterOrSearch={hasActiveFilterOrSearch}
              isExpanded={isExpanded}
              toggleExpanded={toggleExpanded}
              sort={sort}
              onToggleSort={toggleSort}
              isShowingAll={isShowingAll}
              toggleShowAll={toggleShowAll}
              canManage={canManage}
              onAddAgent={openAddAgentDialog}
            />
          </>
        ))}

      {viewMode === "agent" &&
        (agentViewEmpty && hasActiveFilterOrSearch ? (
          emptyMatchState
        ) : (
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            {agentViewRows.length === 0 && !hasActiveFilterOrSearch && (
              <p className="py-10 text-center text-[12.5px] text-muted-foreground">
                No agents yet.
              </p>
            )}
            {agentViewRows.map((row) => (
              <AgentRow
                key={row.agentId}
                agentId={row.agentId}
                agentName={row.agentName}
                agencyName={row.agencyName}
                phone={row.phone}
                phoneLink={row.phoneLink}
                email={row.email}
                endDate={row.endDate}
                playerCount={row.playerCount}
                players={row.players}
                expanded={isExpanded(`agent-${row.agentId}`)}
                onToggleExpanded={() => toggleExpanded(`agent-${row.agentId}`)}
                sort={sort}
                onToggleSort={toggleSort}
                showAll={isShowingAll(`agent-${row.agentId}`)}
                onToggleShowAll={() => toggleShowAll(`agent-${row.agentId}`)}
                matchHint={getMatchHint(
                  row.players.length,
                  row.playerCount,
                  hasActiveSearch,
                  activeFilterCount,
                )}
                canManage={canManage}
                onAddPlayer={() =>
                  openAddPlayerDialog(row.agentId, row.agentName)
                }
                onMovePlayer={(player) =>
                  openMovePlayerDialog(player, row.agentId)
                }
                onRemovePlayer={(player) =>
                  openRemoveFromAgentDialog(player, row.agentId)
                }
                selectedPlayers={selectedPlayersForAgent(row.agentId)}
                onToggleSelectRow={(player) =>
                  toggleSelectRow(row.agentId, player)
                }
                onToggleSelectAll={(players) =>
                  toggleSelectAllForAgent(row.agentId, players)
                }
                onMoveSelected={() =>
                  openMoveSelectedDialog(row.agentId, row.agentName)
                }
                onClearSelection={clearSelection}
              />
            ))}
            <NoAgentGroup
              noAgent={directory.noAgent}
              hasActiveFilterOrSearch={hasActiveFilterOrSearch}
              isExpanded={isExpanded}
              toggleExpanded={toggleExpanded}
              sort={sort}
              onToggleSort={toggleSort}
              isShowingAll={isShowingAll}
              toggleShowAll={toggleShowAll}
              canManage={canManage}
              onAddAgent={openAddAgentDialog}
            />
          </div>
        ))}

      {viewMode === "club" &&
        (clubViewEmpty && hasActiveFilterOrSearch ? (
          emptyMatchState
        ) : (
          <>
            {clubViewEmpty && !hasActiveFilterOrSearch && (
              <p className="py-10 text-center text-[12.5px] text-muted-foreground">
                No players yet.
              </p>
            )}
            {clubViewGroups.map((group) => {
              const key = `club-${group.teamShortName ?? "no-club"}`;
              return (
                <div
                  key={key}
                  className="mb-3 overflow-hidden rounded-lg border border-border bg-card"
                >
                  <div
                    onClick={() => toggleExpanded(key)}
                    className="flex cursor-pointer items-center gap-2 px-3.5 py-3 hover:bg-table-row-hover"
                  >
                    <span className="text-[14px] font-bold text-foreground">
                      {group.teamShortName ?? "No club"}
                    </span>
                    <span className="ml-auto text-[11.5px] text-muted-foreground">
                      {group.players.length} player
                      {group.players.length === 1 ? "" : "s"}
                    </span>
                  </div>
                  {isExpanded(key) && (
                    <div className="border-t border-border px-2 py-1">
                      <PlayerTable
                        players={group.players}
                        sort={sort}
                        onToggleSort={toggleSort}
                        showAll={isShowingAll(key)}
                        onToggleShowAll={() => toggleShowAll(key)}
                        showAgentColumn
                        renderRowAction={(player) =>
                          player.isNoAgent || !player.agentId ? null : (
                            <PlayerRowMenu
                              player={player}
                              canManage={canManage}
                              onMove={() =>
                                openMovePlayerDialog(player, player.agentId!)
                              }
                              onRemove={() =>
                                openRemoveFromAgentDialog(
                                  player,
                                  player.agentId!,
                                )
                              }
                            />
                          )
                        }
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </>
        ))}
    </div>
  );

  const dialogs = (
    <>
      <AddPlayerDialog
        key={
          addDialogTarget
            ? `add-player-${addDialogTarget.mode}-${addDialogTarget.agentId ?? ""}-${addDialogTarget.playerId ?? ""}`
            : "add-player-closed"
        }
        target={addDialogTarget}
        agentOptions={agentOptions}
        onClose={closeAddDialog}
      />
      <AgencyFormDialog
        open={createAgencyDialogOpen}
        onClose={closeCreateAgencyDialog}
      />
      <AgentFormDialog
        key={
          createAgentDialogOpen
            ? `add-agent-${createAgentAgencyId ?? "none"}`
            : "add-agent-closed"
        }
        open={createAgentDialogOpen}
        agencyOptions={agencyOptions}
        defaultCompanyId={createAgentAgencyId}
        onClose={closeCreateAgentDialog}
      />
      <MovePlayerDialog
        target={movePlayerTarget}
        agentOptions={agentOptions}
        onClose={closeMovePlayerDialog}
      />
      <RemoveFromAgentDialog
        target={removeFromAgentTarget}
        onClose={closeRemoveFromAgentDialog}
      />
      <MoveSelectedPlayersDialog
        target={moveSelectedTarget}
        agentOptions={agentOptions}
        onClose={closeMoveSelectedDialog}
      />
    </>
  );

  if (isMobile) {
    return (
      <>
        <MobileHeader title="Player Manager" />
        <div className="flex-1 overflow-auto p-2.5">
          {canManage ? (
            <div className="mb-2.5 flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={openCreateAgencyDialog}
              >
                Add agency
              </Button>
              <Button
                size="sm"
                className="flex-1"
                onClick={() => openCreateAgentDialog()}
              >
                Add agent
              </Button>
            </div>
          ) : (
            <p className="mb-2.5 text-[11.5px] text-muted-foreground">
              View only. You don&apos;t have permission to make changes here.
            </p>
          )}
          {body}
        </div>
        {dialogs}
      </>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <PlayerManagerHeader
        counts={directory.counts}
        canManage={canManage}
        onAddAgency={openCreateAgencyDialog}
        onAddAgent={openCreateAgentDialog}
      />
      <div className="flex-1 overflow-auto bg-muted px-5">
        <div className="h-[calc(100vh-130px)] overflow-auto">{body}</div>
      </div>
      {dialogs}
    </div>
  );
};

export default PlayerManagerList;
