import { useMemo, useState } from "react";
import { useGetDirectory } from "@/app/api/react-query/player-manager";
import { useCapabilities } from "@/lib/capabilities";
import { getFilterChips } from "./util";
import { usePlayerManagerFilters } from "./hooks/usePlayerManagerFilters";
import { useDirectoryViewState } from "./hooks/useDirectoryViewState";
import { useRowSelection } from "./hooks/useRowSelection";
import { usePlayerManagerDialogs } from "./hooks/usePlayerManagerDialogs";

export const useDirectoryList = () => {
  const { canChange } = useCapabilities();
  const canManage = canChange("players");

  const filters = usePlayerManagerFilters();

  const {
    data: directory,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetDirectory(filters.requestFilters);

  const viewState = useDirectoryViewState(
    directory,
    filters.hasActiveFilterOrSearch,
  );
  const selection = useRowSelection();
  const dialogs = usePlayerManagerDialogs(
    directory,
    selection.selectedPlayersForAgent,
    selection.clearSelection,
  );

  const filterChips = useMemo(
    () =>
      directory ? getFilterChips(filters.appliedFilters, directory.options) : [],
    [filters.appliedFilters, directory],
  );

  const setViewMode = (mode: typeof viewState.viewMode) => {
    viewState.setViewMode(mode);
    viewState.resetExpansion(false);
    selection.clearSelection();
  };

  // Reset expansion + selection whenever the active search/filters change,
  // since the result set underneath them is now different.
  const requestKey = JSON.stringify(filters.requestFilters);
  const [previousRequestKey, setPreviousRequestKey] = useState(requestKey);
  if (directory && previousRequestKey !== requestKey) {
    setPreviousRequestKey(requestKey);
    viewState.resetExpansion(filters.hasActiveFilterOrSearch);
    selection.clearSelection();
  }

  return {
    directory,
    isLoading,
    isError,
    error,
    refetch,
    canManage,

    viewMode: viewState.viewMode,
    setViewMode,
    isExpanded: viewState.isExpanded,
    toggleExpanded: viewState.toggleExpanded,
    expandAll: viewState.expandAll,
    collapseAll: viewState.collapseAll,
    sort: viewState.sort,
    toggleSort: viewState.toggleSort,
    isShowingAll: viewState.isShowingAll,
    toggleShowAll: viewState.toggleShowAll,
    agentViewRows: viewState.agentViewRows,
    clubViewGroups: viewState.clubViewGroups,

    searchInput: filters.searchInput,
    setSearchValue: filters.setSearchValue,
    clearSearch: filters.clearSearch,
    hasActiveSearch: filters.hasActiveSearch,
    filtersOpen: filters.filtersOpen,
    openFilters: filters.openFilters,
    closeFilters: filters.closeFilters,
    toggleFilters: filters.toggleFilters,
    filterDraft: filters.filterDraft,
    updateFilterDraft: filters.updateFilterDraft,
    applyFilters: filters.applyFilters,
    clearFiltersPanel: filters.clearFiltersPanel,
    activeFilterCount: filters.activeFilterCount,
    filterChips,
    removeFilter: filters.removeFilter,
    clearAll: filters.clearAll,
    hasActiveFilterOrSearch: filters.hasActiveFilterOrSearch,

    addDialogTarget: dialogs.addDialogTarget,
    openAddPlayerDialog: dialogs.openAddPlayerDialog,
    openAddAgentDialog: dialogs.openAddAgentDialog,
    closeAddDialog: dialogs.closeAddDialog,
    agentOptions: dialogs.agentOptions,
    agencyOptions: dialogs.agencyOptions,
    createAgencyDialogOpen: dialogs.createAgencyDialogOpen,
    openCreateAgencyDialog: dialogs.openCreateAgencyDialog,
    closeCreateAgencyDialog: dialogs.closeCreateAgencyDialog,
    createAgentDialogOpen: dialogs.createAgentDialogOpen,
    createAgentAgencyId: dialogs.createAgentAgencyId,
    openCreateAgentDialog: dialogs.openCreateAgentDialog,
    closeCreateAgentDialog: dialogs.closeCreateAgentDialog,
    movePlayerTarget: dialogs.movePlayerTarget,
    openMovePlayerDialog: dialogs.openMovePlayerDialog,
    closeMovePlayerDialog: dialogs.closeMovePlayerDialog,
    removeFromAgentTarget: dialogs.removeFromAgentTarget,
    openRemoveFromAgentDialog: dialogs.openRemoveFromAgentDialog,
    closeRemoveFromAgentDialog: dialogs.closeRemoveFromAgentDialog,
    moveSelectedTarget: dialogs.moveSelectedTarget,
    openMoveSelectedDialog: dialogs.openMoveSelectedDialog,
    closeMoveSelectedDialog: dialogs.closeMoveSelectedDialog,

    selectedPlayersForAgent: selection.selectedPlayersForAgent,
    toggleSelectRow: selection.toggleSelectRow,
    toggleSelectAllForAgent: selection.toggleSelectAllForAgent,
    clearSelection: selection.clearSelection,
  };
};
