"use client";

import { ChevronRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { NoAgentGroup as NoAgentGroupType } from "@/app/api/type/player-manager";
import { Button } from "@/components/ui/button";
import {
  PlayerManagerSortColumn,
  PlayerManagerSortState,
} from "./type";
import { PlayerTable } from "./PlayerTable";

type NoAgentGroupProps = {
  noAgent: NoAgentGroupType;
  hasActiveFilterOrSearch: boolean;
  isExpanded: (id: string) => boolean;
  toggleExpanded: (id: string) => void;
  sort: PlayerManagerSortState;
  onToggleSort: (column: PlayerManagerSortColumn) => void;
  isShowingAll: (id: string) => boolean;
  toggleShowAll: (id: string) => void;
  canManage: boolean;
  onAddAgent: (playerId: number, playerName: string) => void;
};

const Bar = ({
  label,
  count,
  expandable,
  expanded,
  onClick,
  children,
}: {
  label: string;
  count: number;
  expandable: boolean;
  expanded: boolean;
  onClick: () => void;
  children?: React.ReactNode;
}) => (
  <div className="border-b border-border last:border-b-0">
    <div
      onClick={expandable ? onClick : undefined}
      className={cn(
        "flex items-center gap-2 px-3.5 py-2.5",
        expandable && "cursor-pointer hover:bg-table-row-hover",
      )}
    >
      {expandable ? (
        <ChevronRight
          className={cn(
            "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform",
            expanded && "rotate-90",
          )}
        />
      ) : (
        <span className="w-3.5 shrink-0" />
      )}
      <span className="text-[13px] font-semibold text-foreground">
        {label}
      </span>
      <span className="ml-auto text-[12px] text-muted-foreground">
        {count} player{count === 1 ? "" : "s"}
      </span>
    </div>
    {expanded && children}
  </div>
);

export const NoAgentGroup = ({
  noAgent,
  hasActiveFilterOrSearch,
  isExpanded,
  toggleExpanded,
  sort,
  onToggleSort,
  isShowingAll,
  toggleShowAll,
  canManage,
  onAddAgent,
}: NoAgentGroupProps) => {
  const total = noAgent.listed.count + noAgent.notListed.count;
  if (total === 0) return null;

  const addAgentAction = canManage
    ? (player: { playerId: number; playerName: string }) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onAddAgent(player.playerId, player.playerName)}
        >
          <Plus className="h-3 w-3" />
          Add agent
        </Button>
      )
    : undefined;

  const groupExpanded = isExpanded("no-agent");

  return (
    <div className="mb-3 overflow-hidden rounded-lg border border-border bg-card">
      <div
        onClick={() => toggleExpanded("no-agent")}
        className="flex cursor-pointer items-center gap-2 px-3.5 py-3 hover:bg-table-row-hover"
      >
        <ChevronRight
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
            groupExpanded && "rotate-90",
          )}
        />
        <span className="text-[14px] font-bold text-foreground">
          No agent
        </span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">
          {total} player{total === 1 ? "" : "s"}
        </span>
      </div>

      {groupExpanded && (
        <div className="border-t border-border">
          {noAgent.listed.count > 0 && (
            <Bar
              label="Listed"
              count={noAgent.listed.count}
              expandable
              expanded={isExpanded("no-agent-listed")}
              onClick={() => toggleExpanded("no-agent-listed")}
            >
              <div className="pb-2 pl-6">
                <PlayerTable
                  players={noAgent.listed.players.map((player) => ({
                    allocationId: 0,
                    playerId: player.playerId,
                    playerName: player.playerName,
                    teamShortName: player.teamShortName,
                    agentId: null,
                    agentName: null,
                    agencyName: null,
                    startDate: null,
                    contractEndSeason: player.contractEndSeason,
                    isNoAgent: true,
                  }))}
                  sort={sort}
                  onToggleSort={onToggleSort}
                  showAll={isShowingAll("no-agent-listed")}
                  onToggleShowAll={() => toggleShowAll("no-agent-listed")}
                  hideSinceColumn
                  renderRowAction={addAgentAction}
                />
              </div>
            </Bar>
          )}

          {noAgent.notListed.count > 0 && (
            <Bar
              label="Not listed"
              count={noAgent.notListed.count}
              expandable={hasActiveFilterOrSearch}
              expanded={isExpanded("no-agent-not-listed")}
              onClick={() => toggleExpanded("no-agent-not-listed")}
            >
              {hasActiveFilterOrSearch ? (
                <div className="pb-2 pl-6">
                  <PlayerTable
                    players={noAgent.notListed.players.map((player) => ({
                      allocationId: 0,
                      playerId: player.playerId,
                      playerName: player.playerName,
                      teamShortName: player.teamShortName,
                      agentId: null,
                      agentName: null,
                      agencyName: null,
                      startDate: null,
                      contractEndSeason: player.contractEndSeason,
                      isNoAgent: true,
                    }))}
                    sort={sort}
                    onToggleSort={onToggleSort}
                    showAll={isShowingAll("no-agent-not-listed")}
                    onToggleShowAll={() => toggleShowAll("no-agent-not-listed")}
                    hideSinceColumn
                    renderRowAction={addAgentAction}
                  />
                </div>
              ) : null}
            </Bar>
          )}

          {!hasActiveFilterOrSearch && noAgent.notListed.count > 0 && (
            <p className="px-3.5 pb-3 pl-9 text-[11.5px] text-muted-foreground">
              Choose a filter or search to see these players.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
