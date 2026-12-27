"use client";

import {
  PlayerDatabaseFilters,
  PlayerDatabaseOptions,
} from "@/app/api/type/player-database";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { ColumnPicker } from "./ColumnPicker";
import { FilterPopover } from "./FilterPopover";
import { PlayerDatabaseColumnKey } from "./type";
import { countActiveFilters } from "./util";

type PlayerDatabaseToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  filters: PlayerDatabaseFilters;
  options: PlayerDatabaseOptions;
  onApplyFilters: (filters: PlayerDatabaseFilters) => void;
  onClearFilters: () => void;
  columns: PlayerDatabaseColumnKey[];
  onToggleColumn: (key: PlayerDatabaseColumnKey, visible: boolean) => void;
  onResetColumns: () => void;
  isMobile: boolean;
};

export const PlayerDatabaseToolbar = ({
  search,
  onSearchChange,
  filters,
  options,
  onApplyFilters,
  onClearFilters,
  columns,
  onToggleColumn,
  onResetColumns,
  isMobile,
}: PlayerDatabaseToolbarProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search players"
          aria-label="Search players"
          className="h-9 pl-8 text-[13px]"
        />
      </div>

      <FilterPopover
        filters={filters}
        options={options}
        activeCount={countActiveFilters(filters)}
        onApply={onApplyFilters}
        onClear={onClearFilters}
      />

      {!isMobile && (
        <ColumnPicker
          columns={columns}
          onToggle={onToggleColumn}
          onReset={onResetColumns}
        />
      )}
    </div>
  );
};
