"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { routeUrl } from "@/lib/route-url";
import { BASE_URL } from "@/lib/api-constant";
import { cn, formatDate } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  PlayerManagerSortColumn,
  PlayerManagerSortState,
} from "./type";
import { ClubViewPlayerRow } from "./type";
import { PLAYER_MANAGER_PAGE_SIZE, sortPlayerRows } from "./util";

type PlayerTableSelection = {
  selectedIds: Set<number>;
  onToggleRow: (player: ClubViewPlayerRow) => void;
  onToggleAll: (players: ClubViewPlayerRow[]) => void;
};

type PlayerTableProps = {
  players: ClubViewPlayerRow[];
  sort: PlayerManagerSortState;
  onToggleSort: (column: PlayerManagerSortColumn) => void;
  showAll: boolean;
  onToggleShowAll: () => void;
  showAgentColumn?: boolean;
  hideSinceColumn?: boolean;
  renderRowAction?: (player: ClubViewPlayerRow) => ReactNode;
  selection?: PlayerTableSelection;
};

const headerClass =
  "px-2 py-1.5 text-left text-[9.5px] font-bold uppercase tracking-[0.6px] text-muted-foreground select-none";

const SortableHeader = ({
  column,
  label,
  sort,
  onToggleSort,
  align,
}: {
  column: PlayerManagerSortColumn;
  label: string;
  sort: PlayerManagerSortState;
  onToggleSort: (column: PlayerManagerSortColumn) => void;
  align?: "right";
}) => {
  const active = sort.column === column;
  return (
    <button
      type="button"
      onClick={() => onToggleSort(column)}
      className={cn(
        headerClass,
        "flex cursor-pointer items-center gap-1",
        align === "right" && "justify-end",
        active && "text-foreground",
      )}
    >
      {label}
      <span className="text-[8px] opacity-70">
        {active ? (sort.direction === "asc" ? "▲" : "▼") : "↕"}
      </span>
    </button>
  );
};

const ClubCell = ({ teamShortName }: { teamShortName: string | null }) => {
  const [imgError, setImgError] = useState(false);

  if (!teamShortName) {
    return <span className="text-[12px] text-muted-foreground">—</span>;
  }

  return (
    <div className="flex items-center gap-1.5">
      {!imgError && (
        <img
          src={`${BASE_URL}/_shared/clubs/${teamShortName}.png`}
          alt=""
          className="h-4 w-4 shrink-0 rounded-full"
          onError={() => setImgError(true)}
        />
      )}
      <span className="truncate text-[12px] text-foreground">
        {teamShortName}
      </span>
    </div>
  );
};

const PlayerCard = ({
  player,
  showAgentColumn,
  hideSinceColumn,
  selection,
  renderRowAction,
}: {
  player: ClubViewPlayerRow;
  showAgentColumn: boolean;
  hideSinceColumn: boolean;
  selection?: PlayerTableSelection;
  renderRowAction?: (player: ClubViewPlayerRow) => ReactNode;
}) => {
  const subParts = [
    showAgentColumn
      ? player.isNoAgent
        ? "No agent"
        : `${player.agentName}, ${player.agencyName}`
      : null,
    player.contractEndSeason
      ? `Contract ends ${player.contractEndSeason}`
      : "No contract",
    !hideSinceColumn
      ? player.startDate
        ? `since ${formatDate(player.startDate, "D MMM YYYY")}`
        : "no start date"
      : null,
  ].filter(Boolean);

  return (
    <div className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2.5">
      {selection && (
        <Checkbox
          checked={selection.selectedIds.has(player.allocationId)}
          onCheckedChange={() => selection.onToggleRow(player)}
          aria-label={`Select ${player.playerName}`}
          className="h-[18px] w-[18px]"
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <Link
            href={`${routeUrl.playerProfile}?playerId=${player.playerId}`}
            className="truncate text-[13.5px] font-semibold text-foreground hover:text-primary hover:underline"
          >
            {player.playerName}
          </Link>
          {!showAgentColumn && player.teamShortName && (
            <ClubCell teamShortName={player.teamShortName} />
          )}
        </div>
        <div className="mt-0.5 truncate text-[11.5px] text-muted-foreground">
          {subParts.join(" · ")}
        </div>
      </div>
      {renderRowAction && <div className="shrink-0">{renderRowAction(player)}</div>}
    </div>
  );
};

export const PlayerTable = ({
  players,
  sort,
  onToggleSort,
  showAll,
  onToggleShowAll,
  showAgentColumn = false,
  hideSinceColumn = false,
  renderRowAction,
  selection,
}: PlayerTableProps) => {
  const isMobile = useIsMobile();
  const sorted = sortPlayerRows(players, sort);
  const visible = showAll ? sorted : sorted.slice(0, PLAYER_MANAGER_PAGE_SIZE);
  const hasMore = sorted.length > PLAYER_MANAGER_PAGE_SIZE;

  if (isMobile) {
    return (
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border px-1 pb-1.5">
          <SortableHeader
            column="player"
            label="Player"
            sort={sort}
            onToggleSort={onToggleSort}
          />
          <SortableHeader
            column="club"
            label="Club"
            sort={sort}
            onToggleSort={onToggleSort}
          />
          {!hideSinceColumn && (
            <SortableHeader
              column="since"
              label="Since"
              sort={sort}
              onToggleSort={onToggleSort}
            />
          )}
          <SortableHeader
            column="contractEnd"
            label="Contract ends"
            sort={sort}
            onToggleSort={onToggleSort}
          />
        </div>

        {visible.map((player) => (
          <PlayerCard
            key={player.allocationId || player.playerId}
            player={player}
            showAgentColumn={showAgentColumn}
            hideSinceColumn={hideSinceColumn}
            selection={selection}
            renderRowAction={renderRowAction}
          />
        ))}

        {hasMore && (
          <div className="flex justify-center py-2">
            <Button variant="ghost" size="sm" onClick={onToggleShowAll}>
              {showAll ? "Show first 25" : `Show all ${sorted.length} players`}
            </Button>
          </div>
        )}
      </div>
    );
  }

  const allVisibleSelected =
    !!selection &&
    visible.length > 0 &&
    visible.every((player) => selection.selectedIds.has(player.allocationId));

  const gridCols = [
    ...(selection ? ["auto"] : []),
    "2fr",
    ...(showAgentColumn ? ["1.4fr"] : []),
    "1fr",
    ...(hideSinceColumn ? [] : ["0.9fr"]),
    "0.9fr",
    ...(renderRowAction ? ["auto"] : []),
  ].join(" ");

  const rowClassName = cn("grid items-center gap-2");

  return (
    <div className="flex flex-col">
      <div
        className={cn(rowClassName, "border-b border-border px-2")}
        style={{ gridTemplateColumns: gridCols }}
      >
        {selection && (
          <Checkbox
            checked={allVisibleSelected}
            onCheckedChange={() => selection.onToggleAll(visible)}
            aria-label="Select all shown players"
          />
        )}
        <SortableHeader
          column="player"
          label="Player"
          sort={sort}
          onToggleSort={onToggleSort}
        />
        {showAgentColumn && <div className={headerClass}>Agent</div>}
        <SortableHeader
          column="club"
          label="Club"
          sort={sort}
          onToggleSort={onToggleSort}
        />
        {!hideSinceColumn && (
          <SortableHeader
            column="since"
            label="With agent since"
            sort={sort}
            onToggleSort={onToggleSort}
          />
        )}
        <SortableHeader
          column="contractEnd"
          label="Contract ends"
          sort={sort}
          onToggleSort={onToggleSort}
          align="right"
        />
        {renderRowAction && <div className={headerClass} />}
      </div>

      {visible.map((player) => (
        <div
          key={player.allocationId || player.playerId}
          className={cn(rowClassName, "border-b border-border px-2 py-1.5")}
          style={{ gridTemplateColumns: gridCols }}
        >
          {selection && (
            <Checkbox
              checked={selection.selectedIds.has(player.allocationId)}
              onCheckedChange={() => selection.onToggleRow(player)}
              aria-label={`Select ${player.playerName}`}
            />
          )}
          <Link
            href={`${routeUrl.playerProfile}?playerId=${player.playerId}`}
            className="truncate text-[12.5px] font-semibold text-foreground hover:text-primary hover:underline"
          >
            {player.playerName}
          </Link>
          {showAgentColumn && (
            <span className="truncate text-[12px] text-muted-foreground">
              {player.isNoAgent
                ? "No agent"
                : `${player.agentName}, ${player.agencyName}`}
            </span>
          )}
          <ClubCell teamShortName={player.teamShortName} />
          {!hideSinceColumn && (
            <span className="text-[12px] text-muted-foreground">
              {player.startDate
                ? formatDate(player.startDate, "D MMM YYYY")
                : "No start date"}
            </span>
          )}
          <span className="text-right text-[12px] tabular-nums text-foreground">
            {player.contractEndSeason ?? "—"}
          </span>
          {renderRowAction && (
            <div className="flex justify-end">{renderRowAction(player)}</div>
          )}
        </div>
      ))}

      {hasMore && (
        <div className="flex justify-center py-2">
          <Button variant="ghost" size="sm" onClick={onToggleShowAll}>
            {showAll ? "Show first 25" : `Show all ${sorted.length} players`}
          </Button>
        </div>
      )}
    </div>
  );
};
