"use client";

import { SearchIcon, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { DirectoryFilterParams, DirectoryOptions } from "@/app/api/type/player-manager";
import { PlayerManagerViewMode } from "./type";
import { FilterPanel } from "./FilterPanel";

type PlayerManagerToolbarProps = {
  viewMode: PlayerManagerViewMode;
  onViewModeChange: (mode: PlayerManagerViewMode) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  searchInput: string;
  onSearchChange: (value: string) => void;
  filtersOpen: boolean;
  onOpenFilters: () => void;
  onCloseFilters: () => void;
  activeFilterCount: number;
  filterDraft: DirectoryFilterParams;
  filterOptions: DirectoryOptions;
  onFilterDraftChange: <K extends keyof DirectoryFilterParams>(
    key: K,
    value: DirectoryFilterParams[K],
  ) => void;
  onApplyFilters: () => void;
  onClearFiltersPanel: () => void;
};

const VIEW_MODES: { value: PlayerManagerViewMode; label: string }[] = [
  { value: "agency", label: "Agency" },
  { value: "agent", label: "Agent" },
  { value: "club", label: "Club" },
];

export const PlayerManagerToolbar = ({
  viewMode,
  onViewModeChange,
  onExpandAll,
  onCollapseAll,
  searchInput,
  onSearchChange,
  filtersOpen,
  onOpenFilters,
  onCloseFilters,
  activeFilterCount,
  filterDraft,
  filterOptions,
  onFilterDraftChange,
  onApplyFilters,
  onClearFiltersPanel,
}: PlayerManagerToolbarProps) => (
  <div className="mb-3.5 flex flex-wrap items-center gap-2">
    <div className="inline-flex rounded-md border border-border bg-card p-0.5">
      {VIEW_MODES.map((mode) => (
        <button
          key={mode.value}
          type="button"
          onClick={() => onViewModeChange(mode.value)}
          className={cn(
            "rounded-[5px] px-2.5 py-1 text-[11.5px] font-semibold transition-colors",
            viewMode === mode.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {mode.label}
        </button>
      ))}
    </div>

    <div className="relative min-w-[200px] max-w-[320px] flex-1 basis-full sm:basis-auto">
      <input
        value={searchInput}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search agency, agent or player"
        aria-label="Search agency, agent or player"
        className="w-full rounded-[7px] border border-border bg-input py-2 pl-8 pr-3 text-[12.5px] text-foreground outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-ring"
      />
      <span className="pointer-events-none absolute left-2.5 top-1/2 flex -translate-y-1/2 text-muted-foreground">
        <SearchIcon strokeWidth={1.8} className="h-3 w-3" />
      </span>
    </div>

    <Popover
      open={filtersOpen}
      onOpenChange={(open) => (open ? onOpenFilters() : onCloseFilters())}
    >
      <PopoverTrigger asChild>
        <Button
          variant={activeFilterCount > 0 ? "secondary" : "outline"}
          size="sm"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[380px] p-3.5">
        <FilterPanel
          draft={filterDraft}
          options={filterOptions}
          onChange={onFilterDraftChange}
          onApply={() => {
            onApplyFilters();
            onCloseFilters();
          }}
          onClear={onClearFiltersPanel}
        />
      </PopoverContent>
    </Popover>

    <Button variant="ghost" size="sm" onClick={onExpandAll} className="ml-auto">
      Expand all
    </Button>
    <Button variant="ghost" size="sm" onClick={onCollapseAll}>
      Collapse all
    </Button>
  </div>
);
