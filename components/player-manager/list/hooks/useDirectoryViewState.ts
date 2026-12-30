import { useMemo, useState } from "react";
import { DirectoryResponse } from "@/app/api/type/player-manager";
import {
  PlayerManagerSortColumn,
  PlayerManagerSortState,
  PlayerManagerViewMode,
} from "../type";
import { buildAgentView, buildClubView } from "../util";

const DEFAULT_SORT: PlayerManagerSortState = {
  column: "contractEnd",
  direction: "asc",
};

export const useDirectoryViewState = (
  directory: DirectoryResponse | undefined,
  hasActiveFilterOrSearch: boolean,
) => {
  const [viewMode, setViewMode] = useState<PlayerManagerViewMode>("agency");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<PlayerManagerSortState>(DEFAULT_SORT);
  const [showAllIds, setShowAllIds] = useState<Set<string>>(new Set());

  const agentViewRows = useMemo(
    () => (directory ? buildAgentView(directory) : []),
    [directory],
  );

  const clubViewGroups = useMemo(
    () => (directory ? buildClubView(directory) : []),
    [directory],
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
  }, [
    directory,
    viewMode,
    agentViewRows,
    clubViewGroups,
    hasActiveFilterOrSearch,
  ]);

  const expandAll = () => setExpandedIds(new Set(allGroupIds));
  const collapseAll = () => setExpandedIds(new Set());

  const resetExpansion = (expandAllGroups: boolean) =>
    setExpandedIds(expandAllGroups ? new Set(allGroupIds) : new Set());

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

  return {
    viewMode,
    setViewMode,
    isExpanded,
    toggleExpanded,
    expandAll,
    collapseAll,
    resetExpansion,
    sort,
    toggleSort,
    isShowingAll,
    toggleShowAll,
    agentViewRows,
    clubViewGroups,
    allGroupIds,
  };
};
