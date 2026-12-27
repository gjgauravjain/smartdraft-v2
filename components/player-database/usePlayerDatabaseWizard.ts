"use client";

import { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  PLAYER_DATABASE_LIST_QUERY_KEY,
  useDeletePlayerDatabaseRow,
  useGetPlayerDatabaseList,
  useGetPlayerDatabaseOptions,
  useUpdatePlayerDatabasePosition,
} from "@/app/api/react-query/player-database";
import {
  PlayerDatabaseFilters,
  PlayerDatabaseListParams,
  PlayerDatabaseListResponse,
  PlayerDatabaseRow,
} from "@/app/api/type/player-database";
import { buildPlayerDatabaseListQueryString } from "@/app/api/util/player-database";
import { getErrorMessage } from "@/lib/api-client";
import { useCapabilities } from "@/lib/capabilities";
import { useAppState } from "@/store/useStore";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { PlayerDatabaseColumnKey } from "./type";
import {
  DEFAULT_COLUMN_KEYS,
  EMPTY_FILTERS,
  loadStoredColumns,
  saveStoredColumns,
} from "./util";

const PAGE_SIZE_OPTIONS = [25, 50, 100];

export const usePlayerDatabaseWizard = () => {
  const { currentOrganisation: orgId } = useAppState();
  const { canSee, canChange } = useCapabilities();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300);

  const [filters, setFilters] = useState<PlayerDatabaseFilters>(EMPTY_FILTERS);
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[1]);

  const [columns, setColumns] = useState<PlayerDatabaseColumnKey[]>(
    () => loadStoredColumns() ?? DEFAULT_COLUMN_KEYS,
  );

  const [deleteTarget, setDeleteTarget] = useState<PlayerDatabaseRow | null>(
    null,
  );
  const [positionError, setPositionError] = useState("");

  const canSeePlayers = canSee("players");
  const canChangePlayers = canChange("players");

  const listParams: PlayerDatabaseListParams = useMemo(
    () => ({ page, pageSize, q: debouncedSearch, sort, filters }),
    [page, pageSize, debouncedSearch, sort, filters],
  );

  const listQuery = useGetPlayerDatabaseList(orgId, listParams, canSeePlayers);
  const optionsQuery = useGetPlayerDatabaseOptions(orgId, canSeePlayers);
  const updatePositionMutation = useUpdatePlayerDatabasePosition(orgId);
  const deleteMutation = useDeletePlayerDatabaseRow(orgId);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const applyFilters = (next: PlayerDatabaseFilters) => {
    setFilters(next);
    setPage(1);
  };

  const clearFilters = () => {
    setFilters(EMPTY_FILTERS);
    setSearch("");
    setPage(1);
  };

  const removeFilter = (key: keyof PlayerDatabaseFilters) => {
    setFilters((prev) => ({ ...prev, [key]: "" }));
    setPage(1);
  };

  const handleSortChange = (sortKey: string) => {
    setSort((current) => {
      const currentKey = current.replace("-", "");
      if (currentKey !== sortKey) return sortKey;
      return current.startsWith("-") ? sortKey : `-${sortKey}`;
    });
    setPage(1);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  const toggleColumn = (key: PlayerDatabaseColumnKey, visible: boolean) => {
    setColumns((prev) => {
      const next = visible ? [...prev, key] : prev.filter((c) => c !== key);
      saveStoredColumns(next);
      return next;
    });
  };

  const resetColumns = () => {
    setColumns(DEFAULT_COLUMN_KEYS);
    saveStoredColumns(DEFAULT_COLUMN_KEYS);
  };

  const updatePosition = async (
    row: PlayerDatabaseRow,
    field: "position" | "secondary_position",
    value: string,
  ): Promise<boolean> => {
    setPositionError("");
    const options = optionsQuery.data;
    const option =
      value === "" ? null : options?.positions.find((p) => p.value === value);

    try {
      await updatePositionMutation.mutateAsync({
        playerId: row.id,
        field,
        value: value || null,
      });

      const queryString = buildPlayerDatabaseListQueryString(listParams);
      queryClient.setQueryData<PlayerDatabaseListResponse>(
        [PLAYER_DATABASE_LIST_QUERY_KEY, orgId, queryString],
        (current) => {
          if (!current) return current;
          return {
            ...current,
            results: current.results.map((item) => {
              if (item.id !== row.id) return item;
              if (field === "position") {
                return {
                  ...item,
                  position: value || null,
                  positionLabel: option?.label ?? "",
                  positionShortLabel: option?.shortLabel ?? "",
                };
              }
              return {
                ...item,
                secondaryPosition: value || null,
                secondaryPositionLabel: option?.label ?? null,
                secondaryPositionShortLabel: option?.shortLabel ?? null,
              };
            }),
          };
        },
      );
      return true;
    } catch (error) {
      setPositionError(
        getErrorMessage(error, "Could not save this change."),
      );
      return false;
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      toast.success(`${deleteTarget.displayName} deleted`);
      setDeleteTarget(null);
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not delete this player."));
    }
  };

  return {
    orgId,
    canSeePlayers,
    canChangePlayers,
    search,
    onSearchChange: handleSearchChange,
    filters,
    applyFilters,
    clearFilters,
    removeFilter,
    sort,
    onSortChange: handleSortChange,
    page,
    setPage,
    pageSize,
    onPageSizeChange: handlePageSizeChange,
    pageSizeOptions: PAGE_SIZE_OPTIONS,
    columns,
    toggleColumn,
    resetColumns,
    list: listQuery.data ?? null,
    isListLoading: listQuery.isLoading,
    isListError: listQuery.isError,
    refetchList: listQuery.refetch,
    options: optionsQuery.data ?? null,
    positionError,
    updatePosition,
    deleteTarget,
    setDeleteTarget,
    handleDelete,
    isDeleting: deleteMutation.isPending,
  };
};
