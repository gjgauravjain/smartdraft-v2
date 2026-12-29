"use client";

import { ChevronRight, Mail, Phone, Plus } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { PlayerManagerSortColumn, PlayerManagerSortState } from "./type";
import { ClubViewPlayerRow } from "./type";
import { PlayerTable } from "./PlayerTable";
import { PlayerRowMenu } from "./PlayerRowMenu";
import { formatEmailLink, formatPhoneLink } from "./util";

type AgentRowProps = {
  agentId: number;
  agentName: string;
  agencyName?: string;
  phone: string | null;
  phoneLink: string | null;
  email: string | null;
  endDate: string | null;
  playerCount: number;
  players: ClubViewPlayerRow[];
  expanded: boolean;
  onToggleExpanded: () => void;
  sort: PlayerManagerSortState;
  onToggleSort: (column: PlayerManagerSortColumn) => void;
  showAll: boolean;
  onToggleShowAll: () => void;
  matchHint?: string | null;
  canManage?: boolean;
  onAddPlayer?: () => void;
  onMovePlayer?: (player: ClubViewPlayerRow) => void;
  onRemovePlayer?: (player: ClubViewPlayerRow) => void;
  selectedPlayers?: ClubViewPlayerRow[];
  onToggleSelectRow?: (player: ClubViewPlayerRow) => void;
  onToggleSelectAll?: (players: ClubViewPlayerRow[]) => void;
  onMoveSelected?: () => void;
  onClearSelection?: () => void;
};

export const AgentRow = ({
  agentName,
  agencyName,
  phone,
  phoneLink,
  email,
  endDate,
  playerCount,
  players,
  expanded,
  onToggleExpanded,
  sort,
  onToggleSort,
  showAll,
  onToggleShowAll,
  matchHint,
  canManage,
  onAddPlayer,
  onMovePlayer,
  onRemovePlayer,
  selectedPlayers = [],
  onToggleSelectRow,
  onToggleSelectAll,
  onMoveSelected,
  onClearSelection,
}: AgentRowProps) => {
  const canOpen = playerCount > 0;
  const phoneHref = formatPhoneLink(phoneLink);
  const emailHref = formatEmailLink(email);
  const isMobile = useIsMobile();
  const iconLinkClass = cn(
    "flex items-center justify-center rounded-md text-muted-foreground transition-colors",
    "hover:bg-secondary hover:text-foreground",
    isMobile ? "h-11 w-11" : "h-7 w-7",
  );

  return (
    <div className="border-b border-border last:border-b-0">
      <div
        onClick={() => canOpen && onToggleExpanded()}
        className={cn(
          "flex items-center gap-2 px-3 py-2.5",
          canOpen && "cursor-pointer hover:bg-table-row-hover",
        )}
      >
        {canOpen ? (
          <ChevronRight
            className={cn(
              "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform",
              expanded && "rotate-90",
            )}
          />
        ) : (
          <span className="w-3.5 shrink-0" />
        )}

        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold text-foreground">
            {agentName}
            {agencyName && (
              <span className="ml-1.5 font-normal text-muted-foreground">
                {agencyName}
              </span>
            )}
            {endDate && (
              <span className="ml-1.5 text-[11px] font-normal text-muted-foreground">
                Left {formatDate(endDate, "D MMM YYYY")}
              </span>
            )}
          </div>
        </div>

        <div
          className="flex items-center gap-0.5"
          onClick={(event) => event.stopPropagation()}
        >
          {phoneHref && (
            <a
              href={phoneHref}
              title={phone ?? undefined}
              aria-label={`Call ${agentName}`}
              className={iconLinkClass}
            >
              <Phone className="h-3.5 w-3.5" />
            </a>
          )}
          {emailHref && (
            <a
              href={emailHref}
              title={email ?? undefined}
              aria-label={`Email ${agentName}`}
              className={iconLinkClass}
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <span className="shrink-0 text-right text-[12px] text-muted-foreground">
          {playerCount === 0
            ? "No players"
            : `${playerCount} player${playerCount === 1 ? "" : "s"}`}
        </span>

        {canManage && onAddPlayer && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onAddPlayer();
            }}
            className="flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-[11.5px] font-semibold text-primary hover:underline"
          >
            <Plus className="h-3 w-3" />
            Add player
          </button>
        )}
      </div>

      {expanded && canOpen && (
        <div className="pb-2 pl-6">
          {matchHint && (
            <p className="px-2 pb-1.5 text-[11.5px] text-muted-foreground">
              {matchHint}
            </p>
          )}
          {selectedPlayers.length > 0 && onMoveSelected && onClearSelection && (
            <div className="mb-1.5 flex items-center gap-3 rounded-md bg-secondary px-3 py-1.5">
              <span className="text-[12px] font-semibold text-foreground">
                {selectedPlayers.length} selected
              </span>
              <Button variant="outline" size="sm" onClick={onMoveSelected}>
                Move to another agent
              </Button>
              <Button variant="ghost" size="sm" onClick={onClearSelection}>
                Clear
              </Button>
            </div>
          )}
          <PlayerTable
            players={players}
            sort={sort}
            onToggleSort={onToggleSort}
            showAll={showAll}
            onToggleShowAll={onToggleShowAll}
            selection={
              canManage && onToggleSelectRow && onToggleSelectAll
                ? {
                    selectedIds: new Set(
                      selectedPlayers.map((player) => player.allocationId),
                    ),
                    onToggleRow: onToggleSelectRow,
                    onToggleAll: onToggleSelectAll,
                  }
                : undefined
            }
            renderRowAction={(player) => (
              <PlayerRowMenu
                player={player}
                canManage={!!canManage}
                onMove={() => onMovePlayer?.(player)}
                onRemove={() => onRemovePlayer?.(player)}
              />
            )}
          />
        </div>
      )}
    </div>
  );
};
