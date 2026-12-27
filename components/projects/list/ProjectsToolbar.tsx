"use client";

import { SearchIcon } from "lucide-react";
import {
  SearchableDropdown,
  SearchableDropdownOption,
} from "@/components/ui/searchable-dropdown";
import { Button } from "@/components/ui/button";
import { ProjectsListFilterState, ProjectsSortOption } from "./type";
import { PROJECTS_SORT_OPTIONS } from "./util";

type ProjectsToolbarProps = {
  filters: ProjectsListFilterState;
  yearOptions: SearchableDropdownOption[];
  filteredCount: number;
  totalCount: number;
  onSearchChange: (value: string) => void;
  onYearChange: (value: string) => void;
  onSortChange: (value: ProjectsSortOption) => void;
  onClearFilters: () => void;
};

export const ProjectsToolbar = ({
  filters,
  yearOptions,
  filteredCount,
  totalCount,
  onSearchChange,
  onYearChange,
  onSortChange,
  onClearFilters,
}: ProjectsToolbarProps) => {
  const hasActiveFilters = !!filters.search || filters.year !== "all";

  return (
    <div className="mb-3.5 flex flex-wrap items-center gap-2">
      <div className="relative min-w-[180px] max-w-[300px] flex-1 basis-full sm:basis-auto">
        <input
          value={filters.search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search projects…"
          className="w-full rounded-[7px] border border-border bg-input py-2 pl-8 pr-3 text-[12.5px] text-foreground outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-ring"
        />
        <span className="pointer-events-none absolute left-2.5 top-1/2 flex -translate-y-1/2 text-muted-foreground">
          <SearchIcon strokeWidth={1.8} className="h-3 w-3" />
        </span>
      </div>

      <SearchableDropdown
        value={filters.year}
        options={yearOptions}
        onChange={onYearChange}
        placeholder="All years"
        searchPlaceholder="Search years…"
        triggerClassName="h-auto w-full flex-1 flex-row items-center rounded-md border-border bg-card px-[11px] py-[6px] text-[11.5px] font-semibold text-muted-foreground shadow-none hover:bg-muted sm:w-auto sm:flex-none"
        contentClassName="w-40"
      />

      <SearchableDropdown
        value={filters.sort}
        options={PROJECTS_SORT_OPTIONS}
        onChange={(value) => onSortChange(value as ProjectsSortOption)}
        placeholder="Sort"
        searchPlaceholder="Search sort…"
        triggerClassName="h-auto w-full flex-1 flex-row items-center rounded-md border-border bg-card px-[11px] py-[6px] text-[11.5px] font-semibold text-muted-foreground shadow-none hover:bg-muted sm:w-auto sm:flex-none"
        contentClassName="w-44"
      />

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={onClearFilters}>
          Clear filters
        </Button>
      )}

      <span className="ml-auto text-[12.5px] text-muted-foreground">
        {filteredCount} of {totalCount} project{totalCount === 1 ? "" : "s"}
      </span>
    </div>
  );
};
