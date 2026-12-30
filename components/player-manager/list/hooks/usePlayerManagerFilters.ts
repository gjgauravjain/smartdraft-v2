import { useMemo, useRef, useState } from "react";
import { DirectoryFilterParams } from "@/app/api/type/player-manager";
import { countActiveFilters } from "../util";

const EMPTY_FILTERS: DirectoryFilterParams = {};

export const usePlayerManagerFilters = () => {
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

  const activeFilterCount = countActiveFilters(appliedFilters);
  const hasActiveSearch = search.trim() !== "";
  const hasActiveFilterOrSearch = activeFilterCount > 0 || hasActiveSearch;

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

  return {
    searchInput,
    setSearchValue,
    clearSearch,
    hasActiveSearch,
    appliedFilters,
    requestFilters,
    filtersOpen,
    openFilters,
    closeFilters,
    toggleFilters,
    filterDraft,
    updateFilterDraft,
    applyFilters,
    clearFiltersPanel,
    activeFilterCount,
    removeFilter,
    clearAll,
    hasActiveFilterOrSearch,
  };
};
