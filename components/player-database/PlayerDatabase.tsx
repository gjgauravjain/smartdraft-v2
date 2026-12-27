"use client";

import { useState } from "react";
import { useGetTeams } from "@/app/api/react-query/common";
import { PlayerDatabaseRow } from "@/app/api/type/player-database";
import { ConfirmDangerDialog } from "@/components/common/ConfirmDangerDialog";
import { ErrorState } from "@/components/common/ErrorState";
import { MobileHeader } from "@/components/common/MobileHeader";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsMobile } from "@/hooks/use-mobile";
import { Plus } from "lucide-react";
import { AddEditPlayerDialog } from "./add-edit/AddEditPlayerDialog";
import { FilterChips } from "./FilterChips";
import { ImportPlayersDialog } from "./import/ImportPlayersDialog";
import { PlayerDatabaseMobileCard } from "./PlayerDatabaseMobileCard";
import { PlayerDatabasePager } from "./PlayerDatabasePager";
import { PlayerDatabaseTable } from "./PlayerDatabaseTable";
import { PlayerDatabaseToolbar } from "./PlayerDatabaseToolbar";
import { usePlayerDatabaseWizard } from "./usePlayerDatabaseWizard";

const MOBILE_SORT_OPTIONS = [
  { value: "name", label: "Name (A-Z)" },
  { value: "club", label: "Club" },
  { value: "position", label: "Position" },
  { value: "age", label: "Age" },
  { value: "-age", label: "Age (oldest first)" },
  { value: "contract_end", label: "Contract end" },
];

export const PlayerDatabase = () => {
  const isMobile = useIsMobile();
  const { data: teams = [] } = useGetTeams();
  const [addEditTarget, setAddEditTarget] = useState<"add" | string | null>(
    null,
  );
  const [isImportOpen, setIsImportOpen] = useState(false);

  const {
    orgId,
    canChangePlayers,
    search,
    onSearchChange,
    filters,
    applyFilters,
    clearFilters,
    removeFilter,
    sort,
    onSortChange,
    page,
    setPage,
    pageSize,
    onPageSizeChange,
    pageSizeOptions,
    columns,
    toggleColumn,
    resetColumns,
    list,
    isListLoading,
    isListError,
    refetchList,
    options,
    positionError,
    updatePosition,
    deleteTarget,
    setDeleteTarget,
    handleDelete,
    isDeleting,
  } = usePlayerDatabaseWizard();

  const handleEditPlayer = (row: PlayerDatabaseRow) =>
    setAddEditTarget(String(row.id));

  const content = () => {
    if (!options || isListLoading) {
      return (
        <div className="flex flex-col gap-2 p-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      );
    }

    if (isListError) {
      return (
        <div className="py-10">
          <ErrorState
            message="Players could not be loaded."
            onRetry={refetchList}
          />
        </div>
      );
    }

    if (!list?.results.length) {
      return (
        <div className="flex flex-col items-center gap-2 py-14 text-center">
          <p className="text-[14px] font-semibold text-foreground">
            No players match
          </p>
          <Button variant="link" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      );
    }

    if (isMobile) {
      return (
        <div className="flex flex-col">
          {list.results.map((row) => (
            <PlayerDatabaseMobileCard
              key={row.id}
              row={row}
              options={options}
              teams={teams}
              canChange={canChangePlayers}
              onPositionChange={updatePosition}
              onDelete={setDeleteTarget}
              onEditPlayer={handleEditPlayer}
            />
          ))}
        </div>
      );
    }

    return (
      <PlayerDatabaseTable
        rows={list.results}
        columns={columns}
        options={options}
        teams={teams}
        sort={sort}
        onSortChange={onSortChange}
        canChange={canChangePlayers}
        onPositionChange={updatePosition}
        onDelete={setDeleteTarget}
        onEditPlayer={handleEditPlayer}
      />
    );
  };

  return (
    <div
      className={isMobile ? "flex h-[91vh] flex-col" : "h-[92vh] overflow-auto"}
    >
      {isMobile && (
        <MobileHeader
          title="Player Database"
          onSearch={() => {}}
          onNotifications={() => {}}
        />
      )}

      <div className={isMobile ? "min-h-0 flex-1 overflow-auto" : undefined}>
        <div className="flex flex-col gap-4 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h1 className="text-[18px] font-bold text-foreground">
                Player Database
              </h1>
              {list && (
                <p className="text-[12.5px] text-muted-foreground">
                  {list.count.toLocaleString()} players
                </p>
              )}
            </div>
            {canChangePlayers && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm">
                    <Plus className="h-4 w-4" />
                    Add player
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setAddEditTarget("add")}>
                    Add one player
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {options && (
            <div className="flex flex-wrap items-center gap-2">
              <PlayerDatabaseToolbar
                search={search}
                onSearchChange={onSearchChange}
                filters={filters}
                options={options}
                onApplyFilters={applyFilters}
                onClearFilters={clearFilters}
                columns={columns}
                onToggleColumn={toggleColumn}
                onResetColumns={resetColumns}
                isMobile={isMobile}
              />
              {isMobile && (
                <Select value={sort} onValueChange={onSortChange}>
                  <SelectTrigger className="h-9 w-[150px] text-[13px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    {MOBILE_SORT_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          )}

          {options && (
            <FilterChips
              filters={filters}
              options={options}
              onRemove={removeFilter}
            />
          )}

          {positionError && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-[12.5px] font-medium text-destructive">
              {positionError}
            </p>
          )}

          <div className="rounded-xl border border-border">
            {content()}
            {list && options && (
              <PlayerDatabasePager
                page={page}
                pageSize={pageSize}
                pageSizeOptions={pageSizeOptions}
                total={list.count}
                rowCount={list.results.length}
                onPageChange={setPage}
                onPageSizeChange={onPageSizeChange}
              />
            )}
          </div>
        </div>
      </div>

      <ConfirmDangerDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete player"
        description={`${deleteTarget?.displayName ?? "This player"} will be permanently removed from the database.`}
        actionLabel="Delete player"
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />

      {addEditTarget && (
        <AddEditPlayerDialog
          orgId={orgId}
          playerId={addEditTarget === "add" ? null : addEditTarget}
          onClose={() => setAddEditTarget(null)}
        />
      )}

      {isImportOpen && (
        <ImportPlayersDialog
          orgId={orgId}
          onClose={() => setIsImportOpen(false)}
        />
      )}
    </div>
  );
};
