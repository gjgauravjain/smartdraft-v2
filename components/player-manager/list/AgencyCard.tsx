"use client";

import { ChevronRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { DirectoryAgencyRow } from "@/app/api/type/player-manager";
import { Button } from "@/components/ui/button";
import {
  PlayerManagerSortColumn,
  PlayerManagerSortState,
} from "./type";
import { AgencyContactMenu } from "./AgencyContactMenu";
import { AgentRow } from "./AgentRow";
import { ClubViewPlayerRow } from "./type";
import { formatEmailLink, formatPhoneLink, getMatchHint } from "./util";

type AgencyCardProps = {
  agency: DirectoryAgencyRow;
  expanded: boolean;
  onToggleExpanded: () => void;
  isAgentExpanded: (agentId: number) => boolean;
  onToggleAgentExpanded: (agentId: number) => void;
  sort: PlayerManagerSortState;
  onToggleSort: (column: PlayerManagerSortColumn) => void;
  isShowingAllForAgent: (agentId: number) => boolean;
  onToggleShowAll: (agentId: number) => void;
  hasActiveSearch: boolean;
  activeFilterCount: number;
  canManage: boolean;
  onAddPlayer: (agentId: number, agentName: string) => void;
  onAddAgent: () => void;
  onMovePlayer: (player: ClubViewPlayerRow, agentId: number) => void;
  onRemovePlayer: (player: ClubViewPlayerRow, agentId: number) => void;
  selectedPlayersForAgent: (agentId: number) => ClubViewPlayerRow[];
  onToggleSelectRow: (agentId: number, player: ClubViewPlayerRow) => void;
  onToggleSelectAll: (agentId: number, players: ClubViewPlayerRow[]) => void;
  onMoveSelected: (agentId: number, agentName: string) => void;
  onClearSelection: () => void;
};

export const AgencyCard = ({
  agency,
  expanded,
  onToggleExpanded,
  isAgentExpanded,
  onToggleAgentExpanded,
  sort,
  onToggleSort,
  isShowingAllForAgent,
  onToggleShowAll,
  hasActiveSearch,
  activeFilterCount,
  canManage,
  onAddPlayer,
  onAddAgent,
  onMovePlayer,
  onRemovePlayer,
  selectedPlayersForAgent,
  onToggleSelectRow,
  onToggleSelectAll,
  onMoveSelected,
  onClearSelection,
}: AgencyCardProps) => {
  const phoneHref = formatPhoneLink(agency.phoneLink);
  const emailHref = formatEmailLink(agency.email);
  const websiteHref = agency.websiteLink;
  const hasContact = !!(phoneHref || emailHref || websiteHref);

  return (
    <div className="mb-3 overflow-hidden rounded-lg border border-border bg-card">
      <div
        onClick={onToggleExpanded}
        className="flex cursor-pointer items-center gap-2 px-3.5 py-3 hover:bg-table-row-hover"
      >
        <ChevronRight
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
            expanded && "rotate-90",
          )}
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-bold text-foreground">
            {agency.name}
          </div>
          <div className="text-[11.5px] text-muted-foreground">
            {agency.agentCount} agent{agency.agentCount === 1 ? "" : "s"} ·{" "}
            {agency.playerCount} player{agency.playerCount === 1 ? "" : "s"}
          </div>
        </div>

        {hasContact && (
          <div onClick={(event) => event.stopPropagation()}>
            <AgencyContactMenu
              agencyName={agency.name}
              phone={agency.phone}
              phoneHref={phoneHref}
              email={agency.email}
              emailHref={emailHref}
              websiteHref={websiteHref}
            />
          </div>
        )}
      </div>

      {expanded && (
        <div className="border-t border-border">
          {agency.agents.length === 0 ? (
            <div className="flex items-center justify-between gap-3 px-3.5 py-3">
              <span className="text-[12.5px] text-muted-foreground">
                No agents in this agency.
              </span>
              {canManage && (
                <Button size="sm" onClick={onAddAgent}>
                  <Plus className="mr-1 h-3.5 w-3.5" />
                  Add agent
                </Button>
              )}
            </div>
          ) : (
            agency.agents.map((agent) => (
              <AgentRow
                key={agent.id}
                agentId={agent.id}
                agentName={agent.name}
                phone={agent.phone}
                phoneLink={agent.phoneLink}
                email={agent.email}
                endDate={agent.endDate}
                playerCount={agent.playerCount}
                players={agent.players.map((player) => ({
                  allocationId: player.allocationId,
                  playerId: player.playerId,
                  playerName: player.playerName,
                  teamShortName: player.teamShortName,
                  agentId: agent.id,
                  agentName: agent.name,
                  agencyName: agency.name,
                  startDate: player.startDate,
                  contractEndSeason: player.contractEndSeason,
                  isNoAgent: false,
                }))}
                expanded={isAgentExpanded(agent.id)}
                onToggleExpanded={() => onToggleAgentExpanded(agent.id)}
                sort={sort}
                onToggleSort={onToggleSort}
                showAll={isShowingAllForAgent(agent.id)}
                onToggleShowAll={() => onToggleShowAll(agent.id)}
                matchHint={getMatchHint(
                  agent.players.length,
                  agent.playerCount,
                  hasActiveSearch,
                  activeFilterCount,
                )}
                canManage={canManage}
                onAddPlayer={() => onAddPlayer(agent.id, agent.name)}
                onMovePlayer={(player) => onMovePlayer(player, agent.id)}
                onRemovePlayer={(player) => onRemovePlayer(player, agent.id)}
                selectedPlayers={selectedPlayersForAgent(agent.id)}
                onToggleSelectRow={(player) =>
                  onToggleSelectRow(agent.id, player)
                }
                onToggleSelectAll={(players) =>
                  onToggleSelectAll(agent.id, players)
                }
                onMoveSelected={() => onMoveSelected(agent.id, agent.name)}
                onClearSelection={onClearSelection}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};
