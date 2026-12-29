import { useMemo, useRef, useState } from "react";
import { useGetDirectory } from "@/app/api/react-query/player-manager";
import { useCapabilities } from "@/lib/capabilities";
import { DirectoryFilterParams } from "@/app/api/type/player-manager";
import {
  ClubViewPlayerRow,
  PlayerManagerSortColumn,
  PlayerManagerSortState,
  PlayerManagerViewMode,
} from "./type";
import {
  buildAgentView,
  buildClubView,
  countActiveFilters,
  getFilterChips,
} from "./util";
import {
  AddPlayerDialogTarget,
  MovePlayerTarget,
  MoveSelectedPlayersTarget,
  RemoveFromAgentTarget,
} from "../dialogs/type";
import { buildAgencyOptions, buildAgentOptions } from "../dialogs/util";

const DEFAULT_SORT: PlayerManagerSortState = {
  column: "contractEnd",
  direction: "asc",
};

const EMPTY_FILTERS: DirectoryFilterParams = {};

export const useDirectoryList = () => {
  const { canChange } = useCapabilities();
  const canManage = canChange("players");

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [appliedFilters, setAppliedFilters] =
    useState<DirectoryFilterParams>(EMPTY_FILTERS);
  const [filterDraft, setFilterDraft] =
    useState<DirectoryFilterParams>(EMPTY_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const requestFilters = useMemo(
    () => ({ q: search, ...appliedFilters }),
    [search, appliedFilters],
  );

  const {
    data: directory,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetDirectory(requestFilters);

  const [viewMode, setViewMode] = useState<PlayerManagerViewMode>("agency");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<PlayerManagerSortState>(DEFAULT_SORT);
  const [showAllIds, setShowAllIds] = useState<Set<string>>(new Set());

  const [selection, setSelection] = useState<{
    agentId: number | null;
    players: ClubViewPlayerRow[];
  }>({ agentId: null, players: [] });

  const clearSelection = () => setSelection({ agentId: null, players: [] });

  const selectedPlayersForAgent = (agentId: number) =>
    selection.agentId === agentId ? selection.players : [];

  const toggleSelectRow = (agentId: number, player: ClubViewPlayerRow) => {
    setSelection((prev) => {
      if (prev.agentId !== agentId) {
        return { agentId, players: [player] };
      }
      const exists = prev.players.some(
        (row) => row.allocationId === player.allocationId,
      );
      return {
        agentId,
        players: exists
          ? prev.players.filter(
              (row) => row.allocationId !== player.allocationId,
            )
          : [...prev.players, player],
      };
    });
  };

  const toggleSelectAllForAgent = (
    agentId: number,
    players: ClubViewPlayerRow[],
  ) => {
    setSelection((prev) => {
      const current = prev.agentId === agentId ? prev.players : [];
      const allSelected =
        players.length > 0 &&
        players.every((player) =>
          current.some((row) => row.allocationId === player.allocationId),
        );
      return { agentId, players: allSelected ? [] : players };
    });
  };

  const agentViewRows = useMemo(
    () => (directory ? buildAgentView(directory) : []),
    [directory],
  );

  const clubViewGroups = useMemo(
    () => (directory ? buildClubView(directory) : []),
    [directory],
  );

  const activeFilterCount = countActiveFilters(appliedFilters);
  const hasActiveSearch = search.trim() !== "";
  const hasActiveFilterOrSearch = activeFilterCount > 0 || hasActiveSearch;

  const filterChips = useMemo(
    () =>
      directory ? getFilterChips(appliedFilters, directory.options) : [],
    [appliedFilters, directory],
  );

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const isExpanded = (id: string) => expandedIds.has(id);

  const allGroupIds = useMemo(() => {
    if (!directory) return [];

    const noAgentIds = [
      ...(directory.noAgent.listed.count > 0 ||
      directory.noAgent.notListed.count > 0
        ? ["no-agent"]
        : []),
      ...(directory.noAgent.listed.count > 0 ? ["no-agent-listed"] : []),
      ...(hasActiveFilterOrSearch && directory.noAgent.notListed.count > 0
        ? ["no-agent-not-listed"]
        : []),
    ];

    if (viewMode === "agency") {
      return [
        ...directory.agencies.flatMap((agency) => [
          `agency-${agency.id}`,
          ...agency.agents.map((agent) => `agent-${agent.id}`),
        ]),
        ...noAgentIds,
      ];
    }

    if (viewMode === "agent") {
      return [
        ...agentViewRows.map((row) => `agent-${row.agentId}`),
        ...noAgentIds,
      ];
    }

    return clubViewGroups.map(
      (group) => `club-${group.teamShortName ?? "no-club"}`,
    );
  }, [directory, viewMode, agentViewRows, clubViewGroups, hasActiveFilterOrSearch]);

  const expandAll = () => setExpandedIds(new Set(allGroupIds));
  const collapseAll = () => setExpandedIds(new Set());

  const setViewModeAndReset = (mode: PlayerManagerViewMode) => {
    setViewMode(mode);
    setExpandedIds(new Set());
    clearSelection();
  };

  const toggleSort = (column: PlayerManagerSortColumn) => {
    setSort((prev) =>
      prev.column === column
        ? { column, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { column, direction: "asc" },
    );
  };

  const toggleShowAll = (id: string) => {
    setShowAllIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const isShowingAll = (id: string) => showAllIds.has(id);

  // The response only ever contains matching rows once a search or filter is
  // on, so a change in either opens every surviving group; clearing both
  // collapses back to the Phase 1 default. Adjusted during render (React's
  // recommended pattern for state that depends on a changed value) rather
  // than in an effect, to avoid an extra render pass.
  const requestKey = JSON.stringify(requestFilters);
  const [previousRequestKey, setPreviousRequestKey] = useState(requestKey);
  if (directory && previousRequestKey !== requestKey) {
    setPreviousRequestKey(requestKey);
    setExpandedIds(
      hasActiveFilterOrSearch ? new Set(allGroupIds) : new Set(),
    );
    setSelection({ agentId: null, players: [] });
  }

  const setSearchValue = (value: string) => {
    setSearchInput(value);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      setSearch(value.trim());
    }, 300);
  };

  const clearSearch = () => {
    if (searchTimer.current) clearTimeout(searchTimer.current);
    setSearchInput("");
    setSearch("");
  };

  const openFilters = () => {
    setFilterDraft(appliedFilters);
    setFiltersOpen(true);
  };

  const closeFilters = () => setFiltersOpen(false);

  const toggleFilters = () => {
    if (filtersOpen) {
      closeFilters();
    } else {
      openFilters();
    }
  };

  const updateFilterDraft = <K extends keyof DirectoryFilterParams>(
    key: K,
    value: DirectoryFilterParams[K],
  ) => {
    setFilterDraft((prev) => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    setAppliedFilters(filterDraft);
    setFiltersOpen(false);
  };

  const clearFiltersPanel = () => {
    setAppliedFilters(EMPTY_FILTERS);
    setFilterDraft(EMPTY_FILTERS);
    setFiltersOpen(false);
  };

  const removeFilter = (key: keyof DirectoryFilterParams) => {
    setAppliedFilters((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const clearAll = () => {
    clearSearch();
    setAppliedFilters(EMPTY_FILTERS);
    setFilterDraft(EMPTY_FILTERS);
    setFiltersOpen(false);
  };

  const [addDialogTarget, setAddDialogTarget] =
    useState<AddPlayerDialogTarget | null>(null);

  const openAddPlayerDialog = (agentId: number, agentName: string) =>
    setAddDialogTarget({ mode: "addPlayerToAgent", agentId, agentName });

  const openAddAgentDialog = (playerId: number, playerName: string) =>
    setAddDialogTarget({ mode: "addAgentForPlayer", playerId, playerName });

  const closeAddDialog = () => setAddDialogTarget(null);

  const agentOptions = useMemo(() => buildAgentOptions(directory), [directory]);
  const agencyOptions = useMemo(
    () => buildAgencyOptions(directory),
    [directory],
  );

  const [createAgencyDialogOpen, setCreateAgencyDialogOpen] = useState(false);
  const [createAgentDialogOpen, setCreateAgentDialogOpen] = useState(false);

  const [movePlayerTarget, setMovePlayerTarget] =
    useState<MovePlayerTarget>(null);

  const openMovePlayerDialog = (
    player: ClubViewPlayerRow,
    currentAgentId: number,
  ) =>
    setMovePlayerTarget({
      allocationId: player.allocationId,
      playerId: player.playerId,
      playerName: player.playerName,
      currentAgentId,
    });

  const closeMovePlayerDialog = () => setMovePlayerTarget(null);

  const [removeFromAgentTarget, setRemoveFromAgentTarget] =
    useState<RemoveFromAgentTarget>(null);

  const openRemoveFromAgentDialog = (
    player: ClubViewPlayerRow,
    agentId: number,
  ) =>
    setRemoveFromAgentTarget({
      allocationId: player.allocationId,
      playerId: player.playerId,
      playerName: player.playerName,
      agentId,
      agentLabel: player.agencyName
        ? `${player.agentName}, ${player.agencyName}`
        : (player.agentName ?? ""),
      startDate: player.startDate,
    });

  const closeRemoveFromAgentDialog = () => setRemoveFromAgentTarget(null);

  const [moveSelectedTarget, setMoveSelectedTarget] =
    useState<MoveSelectedPlayersTarget>(null);

  const openMoveSelectedDialog = (agentId: number, agentName: string) =>
    setMoveSelectedTarget({
      agentId,
      agentName,
      players: selectedPlayersForAgent(agentId).map((player) => ({
        allocationId: player.allocationId,
        playerName: player.playerName,
      })),
    });

  const closeMoveSelectedDialog = () => {
    setMoveSelectedTarget(null);
    clearSelection();
  };

  return {
    directory,
    isLoading,
    isError,
    error,
    refetch,
    canManage,
    viewMode,
    setViewMode: setViewModeAndReset,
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
    toggleFilters,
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
    openCreateAgencyDialog: () => setCreateAgencyDialogOpen(true),
    closeCreateAgencyDialog: () => setCreateAgencyDialogOpen(false),
    createAgentDialogOpen,
    openCreateAgentDialog: () => setCreateAgentDialogOpen(true),
    closeCreateAgentDialog: () => setCreateAgentDialogOpen(false),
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
  };
};
